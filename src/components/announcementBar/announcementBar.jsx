import React from 'react';
import Marquee from 'react-fast-marquee';

const messages = [
    'Under Maintenance',
    'Still Updating Content',
    'Please Check Soon',
];

// Feed 8 sets as children — the library clones the whole set once internally,
// giving 16 sets total. No gap possible on any screen size.
const track = Array(8).fill(messages).flat();

function AnnouncementBar() {
    return (
        <div className="py-1 bg-blue-600 overflow-hidden">
            <Marquee speed={100} gradient={false} pauseOnHover>
                {track.map((msg, i) => (
                    <span key={i} className="flex items-center shrink-0">
                        <span className="text-white uppercase text-sm font-medium tracking-widest px-8">
                            {msg}
                        </span>
                        <span className="text-white opacity-30 shrink-0 px-2">✦</span>
                    </span>
                ))}
            </Marquee>
        </div>
    );
}

export default AnnouncementBar;
