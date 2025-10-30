import { useMemo } from "react";

export default function StarRating({ value = 0, onChange, size = 20, readOnly }) {
    const stars = useMemo(() => [1, 2, 3, 4, 5], []);
    const color = "#f5c518";

    return (
        <div style={{ display: "inline-flex", gap: 4 }}>
            {stars.map((s) => (
                <svg
                    key={s}
                    onClick={() => !readOnly && onChange?.(s)}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width={size}
                    height={size}
                    style={{ cursor: readOnly ? "default" : "pointer", filter: "drop-shadow(0 1px 1px rgba(0,0,0,.2))" }}
                    fill={s <= value ? color : "rgba(255,255,255,0.25)"}
                    stroke={s <= value ? color : "rgba(255,255,255,0.25)"}
                >
                    <path d="M12 .587l3.668 7.431 8.21 1.193-5.939 5.792 1.402 8.168L12 18.897l-7.341 3.874 1.402-8.168L.122 9.211l8.21-1.193z" />
                </svg>
            ))}
        </div>
    );
}
