
import "./CatalystLogo.css";

function CatalystLogo() {
    return (
        <div className="catalyst-logo">
            <div className="catalyst-wordmark">
                <svg className="oval-animation" viewBox="0 0 400 110">
                    <ellipse
                        className="oval-line"
                        cx="200"
                        cy="55"
                        rx="192"
                        ry="43"
                    />
                </svg>
                {/* Calcium */}
                <div className="element-tile catalyst-reveal reveal-1">
                    <span className="atomic-number">20</span>
                    <span className="element-symbol">Ca</span>
                    <span className="element-name">Calcium</span>
                </div>

                {/* Tantalum */}
                <div className="element-tile catalyst-reveal reveal-2" >
                    <span className="atomic-number">73</span>
                    <span className="element-symbol">Ta</span>
                    <span className="element-name">Tantalum</span>
                </div>

                {/* Normal L */}
                <span className="normal-letter catalyst-reveal reveal-3">L</span>

                {/* Animated Y flask */}

                <svg


                    className="flask-logo"
                    viewBox="0 0 80 100"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Cartoon bubbling chemistry flask"
                >

                    {/* Cartoon chemical fumes */}
                    <g className="flask-fume">
                        <path
                            className="fume fume-one"
                            d="M32 12 C12 0 48 -5 30 -22"
                        />
                        <path
                            className="fume fume-two"
                            d="M40 12 C60 0 25 -8 48 -25"
                        />
                        <path
                            className="fume fume-three"
                            d="M49 12 C65 2 43 -10 59 -20"
                        />
                    </g>
                    <defs>
                        <clipPath id="flask-clip">
                            <path d="M29 12 H51 V40 L67 77 Q73 94 55 94 H25 Q7 94 13 77 L29 40 Z" />
                        </clipPath>
                    </defs>

                    {/* Flask glass */}
                    <path
                        d="M29 12 H51 V40 L67 77 Q73 94 55 94 H25 Q7 94 13 77 L29 40 Z"
                        fill="#F4FFF6"
                        stroke="#123D2A"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />

                    {/* Flask opening */}
                    <path
                        d="M25 12 H55"
                        stroke="#123D2A"
                        strokeWidth="5"
                        strokeLinecap="round"
                    />

                    <g clipPath="url(#flask-clip)">
                        {/* Green liquid */}
                        <path
                            className="flask-liquid"
                            d="M13 69 Q24 61 36 68 T67 68 L75 100 H5 Z"
                        />

                        {/* Liquid shine */}
                        <path
                            d="M20 76 Q28 70 37 75"
                            fill="none"
                            stroke="#D8F3DC"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />



                    </g>

                    {/* Glass reflection */}
                    <path
                        d="M22 52 L16 69"
                        fill="none"
                        stroke="#A8DDB5"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />

                    {/* Small sparkle */}
                    <path
                        d="M61 23 L63 28 L68 30 L63 32 L61 37 L59 32 L54 30 L59 28 Z"
                        fill="#65B985"
                    />

                    {/* Rising green fume */}
                    <g className="flask-fume">
                        <path
                            d="M34 12 C22 2 45 -2 35 -13"
                            fill="none"
                            stroke="#65B985"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />
                        <path
                            d="M45 12 C57 1 38 -5 49 -17"
                            fill="none"
                            stroke="#A8DDB5"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <circle cx="28" cy="-5" r="3" fill="#65B985" />
                        <circle cx="54" cy="-10" r="2.5" fill="#A8DDB5" />
                    </g>
                </svg>

                {/* Rising green fume */}

                {/* Sulfur */}
                <div className="element-tile catalyst-reveal reveal-4">
                    <span className="atomic-number">16</span>
                    <span className="element-symbol">S</span>
                    <span className="element-name">Sulfur</span>
                </div>

                {/* Normal T */}
                <span className="normal-letter catalyst-reveal reveal-5">T</span>
            </div>

            <p className="centre-name">CHEMISTRY CENTRE</p>
        </div>
    );
}

export default CatalystLogo;
