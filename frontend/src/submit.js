import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
    setCycleNodeIds: state.setCycleNodeIds,
});

export const SubmitButton = () => {
    const { nodes, edges, setCycleNodeIds } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        setCycleNodeIds([]);

        try {
            const payloadNodes = nodes.map((node) => ({ id: node.id }));
            const payloadEdges = edges.map((edge) => ({ source: edge.source, target: edge.target }));

            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes: payloadNodes, edges: payloadEdges }),
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(errorBody || `Request failed with status ${response.status}`);
            }

            const payload = await response.json();
            setResult(payload);
            setCycleNodeIds(payload.cycle_nodes ?? []);
        } catch (submitError) {
            setResult(null);
            setError(submitError.message || 'Failed to analyze pipeline.');
        } finally {
            setLoading(false);
        }
    };

    const dagStyle = result?.is_dag
        ? { color: '#065f46', backgroundColor: '#d1fae5', borderColor: '#6ee7b7' }
        : { color: '#991b1b', backgroundColor: '#fee2e2', borderColor: '#fca5a5' };

    return (
        <div
            style={{
                position: 'fixed',
                left: '50%',
                bottom: '20px',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                zIndex: 20,
            }}
        >
            <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid #d1d5db',
                    backgroundColor: loading ? '#f3f4f6' : '#111827',
                    color: loading ? '#6b7280' : '#ffffff',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontWeight: 600,
                }}
            >
                {loading ? 'Analyzing...' : 'Submit Pipeline'}
            </button>

            {error ? (
                <div
                    style={{
                        width: '320px',
                        border: '1px solid #fca5a5',
                        borderRadius: '8px',
                        backgroundColor: '#fee2e2',
                        color: '#991b1b',
                        padding: '10px 12px',
                        fontSize: '13px',
                    }}
                >
                    {error}
                </div>
            ) : null}

            {result ? (
                <div
                    style={{
                        width: '320px',
                        border: '1px solid #d1d5db',
                        borderRadius: '10px',
                        backgroundColor: '#ffffff',
                        padding: '12px',
                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.06)',
                    }}
                >
                    <div style={{ fontWeight: 700, color: '#111827', marginBottom: '8px' }}>Pipeline Analysis</div>
                    <div style={{ fontSize: '13px', color: '#1f2937', marginBottom: '4px' }}>Nodes: {result.num_nodes}</div>
                    <div style={{ fontSize: '13px', color: '#1f2937', marginBottom: '8px' }}>Edges: {result.num_edges}</div>
                    <div
                        style={{
                            ...dagStyle,
                            border: '1px solid',
                            borderRadius: '6px',
                            padding: '6px 8px',
                            fontSize: '13px',
                            fontWeight: 600,
                        }}
                    >
                        DAG: {result.is_dag ? 'VALID' : 'CYCLE DETECTED'}
                    </div>
                </div>
            ) : null}
        </div>
    );
};
