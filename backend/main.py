from collections import deque
from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class NodePayload(BaseModel):
    id: str


class EdgePayload(BaseModel):
    source: str
    target: str


class PipelinePayload(BaseModel):
    nodes: List[NodePayload]
    edges: List[EdgePayload]


class PipelineAnalysisResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool
    cycle_nodes: List[str]


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def analyse_dag(node_ids: List[str], edges: List[EdgePayload]):
    """Run Kahn's algorithm and return (is_dag, cycle_nodes).

    Any node whose in-degree never reaches 0 during BFS was not processed,
    meaning it is part of a cycle (including self-loops).
    """
    adjacency = {node_id: [] for node_id in node_ids}
    in_degree = {node_id: 0 for node_id in node_ids}

    for edge in edges:
        adjacency[edge.source].append(edge.target)
        in_degree[edge.target] += 1

    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    processed_count = 0

    while queue:
        current = queue.popleft()
        processed_count += 1

        for neighbor in adjacency[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    is_dag = processed_count == len(node_ids)
    cycle_nodes = [] if is_dag else [n for n in node_ids if in_degree[n] > 0]
    return is_dag, cycle_nodes


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse', response_model=PipelineAnalysisResponse)
def parse_pipeline(pipeline: PipelinePayload):
    node_ids = [node.id for node in pipeline.nodes]

    if len(set(node_ids)) != len(node_ids):
        raise HTTPException(status_code=422, detail='Node IDs must be unique.')

    node_set = set(node_ids)
    for edge in pipeline.edges:
        if edge.source not in node_set or edge.target not in node_set:
            raise HTTPException(
                status_code=422,
                detail=f'Edge references unknown node: {edge.source} -> {edge.target}',
            )

    is_dag, cycle_nodes = analyse_dag(node_ids=node_ids, edges=pipeline.edges)

    return PipelineAnalysisResponse(
        num_nodes=len(pipeline.nodes),
        num_edges=len(pipeline.edges),
        is_dag=is_dag,
        cycle_nodes=cycle_nodes,
    )
