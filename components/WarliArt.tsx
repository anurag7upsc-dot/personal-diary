/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

const WarliArt: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <svg
            className={className}
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path d="M199 100 C 199 155 155 199 100 199 L 100 199" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="85" stroke="currentColor" strokeWidth="1.5" />
            
            {/* Person 1 */}
            <path d="M145 155 L 155 170 L 165 155 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M155 140 L 155 155" stroke="currentColor" strokeWidth="1.5" />
            <path d="M145 130 L 155 140 L 165 130" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="155" cy="125" r="5" stroke="currentColor" strokeWidth="1.5" />

            {/* Person 2 */}
            <path d="M100 185 L 110 195 L 120 185 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M110 170 L 110 185" stroke="currentColor" strokeWidth="1.5" />
            <path d="M95 160 L 110 170 L 125 160" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="110" cy="155" r="5" stroke="currentColor" strokeWidth="1.5" />
            
            {/* Person 3 */}
            <path d="M45 155 L 55 170 L 65 155 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M55 140 L 55 155" stroke="currentColor" strokeWidth="1.5" />
            <path d="M45 130 L 55 140 L 65 130" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="55" cy="125" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
};

export default WarliArt;