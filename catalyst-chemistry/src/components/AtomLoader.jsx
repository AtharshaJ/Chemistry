import "./AtomLoader.css";

function AtomLoader({ text = "Submitting..." }) {
    return (
        <span className="atom-loader" role="status" aria-live="polite">
            <span className="atom-visual" aria-hidden="true">
                <span className="atom-orbit orbit-one">
                    <span className="atom-electron"></span>
                </span>

                <span className="atom-orbit orbit-two">
                    <span className="atom-electron"></span>
                </span>

                <span className="atom-orbit orbit-three">
                    <span className="atom-electron"></span>
                </span>

                <span className="atom-nucleus"></span>
            </span>

            <span>{text}</span>
        </span>
    );
}

export default AtomLoader;