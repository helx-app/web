// @ts-nocheck
"use client"

import { SessionContext } from '@/context/SessionContext';
import React, { useContext, useEffect } from 'react';
import { createCannyToken } from './actions';

const BoardToken = 'cc0f4112-ea9e-3657-427b-064709472334';

const Feedback = () => {
    const session = useContext(SessionContext)

    useEffect(() => {
        if (!session) return;

        (function (w, d, i, s) { function l() { if (!d.getElementById(i)) { var f = d.getElementsByTagName(s)[0], e = d.createElement(s); e.type = "text/javascript", e.async = !0, e.src = "https://canny.io/sdk.js", f.parentNode.insertBefore(e, f) } } if ("function" != typeof w.Canny) { var c = function () { c.q.push(arguments) }; c.q = [], w.Canny = c, "complete" === d.readyState ? l() : w.attachEvent ? w.attachEvent("onload", l) : w.addEventListener("load", l, !1) } })(window, document, "canny-jssdk", "script");

        (async () => {
            const ssoToken = await createCannyToken(session.user);

            Canny('render', {
                boardToken: BoardToken,
                basePath: "/dashboard/feedback", // See step 2
                ssoToken: ssoToken, // See step 3,
                theme: 'dark', // options: light [default], dark, auto
            });
        })()
    }, [session]);

    return (
        <div data-canny />
    );
}

export default Feedback;