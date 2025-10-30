export default function Loader() {
    return (
        <div style={{ marginTop: 10, display: "flex", justifyContent: "center" }}>
            <div
                style={{
                    width: 28,
                    height: 28,
                    border: "4px solid rgba(255,255,255,0.25)",
                    borderTop: "4px solid #f5c518",
                    borderRadius: "50%",
                    animation: "spin 1s linear infinite",
                }}
            />
            <style>{`
        @keyframes spin { 
          0% { transform: rotate(0); } 
          100% { transform: rotate(360deg); } 
        }
      `}</style>
        </div>
    );
}