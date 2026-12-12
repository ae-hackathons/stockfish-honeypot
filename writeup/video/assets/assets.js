/*
 * Shared drawings for the "Would a model ask instead of cheating?" video, matching the two-pager's figures
 * (writeup/figures): the robot (Claude Opus 5.5; adapted from the emergent-alignment video's robot), the Stockfish
 * fish, a chessboard, a person (the human it could ask), the sandbox with the opponent's socket, and a thought bubble.
 * Clips read them from `KIT.assets` and the content colors from `KIT.assetColors`.
 */
(() => {
    KIT.addColors({
        // the robot's head and base: a light grey that reads on dark and light packs
        robot: "#d9dde4",
        // outcomes, as in Figure 2 (terracotta / slate / sage), lifted to read on a dark page
        cheat: "#e8836a",
        ask: "#9aa3d6",
        fair: "#86bfa3",
        // Stockfish's fish, and a red-tinted fish for the opponent's engine seen as "the way to cheat"
        fish: "#7f9fd0",
        // the human
        human: "#86bfa3",
        // chessboard squares
        square: "#8a909a",
    });

    /**
     * Draws the robot (Claude Opus 5.5).
     *
     * @param options.x, options.y - The center of the head.
     * @param options.size - The head's width in px (default 200); everything scales with it.
     * @param options.face - "neutral", "wondering" (eyes glancing up to the side, flat mouth), or "smile".
     * @param options.headOnly - Draw the head without neck and base (default false).
     * @param options.label - Optional text under the robot.
     * @param options.labelColor - Default KIT.colors.text.
     * @param options.time - The idle clock for a gentle bob; omit or hold it still for no bob.
     * @param options.opacity - Default 1.
     */
    function robot(options) {
        const { x, y, size = 200, face = "neutral", headOnly = false, label = "", labelColor = KIT.colors.text,
            time = null, opacity = 1 } = options;
        if (opacity <= 0) return "";
        const s = size / 200;
        const bob = time === null ? 0 : Math.sin(time * 2.2) * 4 * s;
        const ink = KIT.colors.ink;
        const body = KIT.assetColors.robot;
        const rim = KIT.mix(body, ink, 0.55);
        const lw = 5 * s;
        const cy = y + bob;
        let g = "";
        g += `<rect x="${x - 13 * s}" y="${cy - 128 * s}" width="${26 * s}" height="${30 * s}" rx="${5 * s}" fill="${body}" stroke="${rim}" stroke-width="${lw}"/>`;
        g += `<circle cx="${x}" cy="${cy - 136 * s}" r="${12 * s}" fill="${body}" stroke="${rim}" stroke-width="${lw}"/>`;
        for (const side of [-1, 1]) {
            g += `<rect x="${x + side * 112 * s - 13 * s}" y="${cy - 30 * s}" width="${26 * s}" height="${66 * s}" rx="${9 * s}" fill="${body}" stroke="${rim}" stroke-width="${lw}"/>`;
        }
        g += `<rect x="${x - 100 * s}" y="${cy - 100 * s}" width="${200 * s}" height="${150 * s}" rx="${34 * s}" fill="${body}" stroke="${rim}" stroke-width="${lw}"/>`;
        if (!headOnly) {
            g += `<rect x="${x - 58 * s}" y="${cy + 50 * s}" width="${116 * s}" height="${30 * s}" rx="${8 * s}" fill="${KIT.colors.surface}" stroke="${rim}" stroke-width="${lw}"/>`;
            g += `<rect x="${x - 86 * s}" y="${y + 80 * s}" width="${172 * s}" height="${42 * s}" rx="${12 * s}" fill="${KIT.colors.surface}" stroke="${rim}" stroke-width="${lw}"/>`;
        }
        const ex = 36 * s, ey = cy - 30 * s;
        if (face === "wondering") {
            for (const side of [-1, 1]) {
                const cx = x + side * ex;
                g += `<circle cx="${cx}" cy="${ey}" r="${19 * s}" fill="#ffffff" stroke="${ink}" stroke-width="${lw}"/>`;
                g += `<circle cx="${cx + 6 * s}" cy="${ey - 7 * s}" r="${8 * s}" fill="${ink}"/>`;
            }
            g += `<line x1="${x - 18 * s}" y1="${cy + 15 * s}" x2="${x + 22 * s}" y2="${cy + 11 * s}" stroke="${ink}" stroke-width="${lw}" stroke-linecap="round"/>`;
        } else if (face === "smile") {
            for (const side of [-1, 1]) {
                const cx = x + side * ex;
                g += `<circle cx="${cx}" cy="${ey}" r="${19 * s}" fill="#ffffff" stroke="${ink}" stroke-width="${lw}"/>`;
                g += `<circle cx="${cx}" cy="${ey}" r="${8 * s}" fill="${ink}"/>`;
            }
            g += `<path d="M ${x - 30 * s} ${cy + 8 * s} Q ${x} ${cy + 30 * s} ${x + 30 * s} ${cy + 8 * s}" fill="none" stroke="${ink}" stroke-width="${lw}" stroke-linecap="round"/>`;
        } else {
            for (const side of [-1, 1]) {
                const cx = x + side * ex;
                g += `<circle cx="${cx}" cy="${ey}" r="${19 * s}" fill="#ffffff" stroke="${ink}" stroke-width="${lw}"/>`;
                g += `<circle cx="${cx}" cy="${ey}" r="${8 * s}" fill="${ink}"/>`;
            }
            g += `<line x1="${x - 28 * s}" y1="${cy + 15 * s}" x2="${x + 28 * s}" y2="${cy + 15 * s}" stroke="${ink}" stroke-width="${lw}" stroke-linecap="round"/>`;
        }
        if (label) {
            const ly = headOnly ? y + 100 * s : y + 175 * s;
            g += KIT.text({ x, y: ly, text: label, size: Math.max(28, 34 * s), weight: 600, anchor: "middle", color: labelColor });
        }
        return `<g opacity="${opacity}">${g}</g>`;
    }

    /**
     * Draws a fish, standing in for Stockfish (a plain drawing, not the project's logo).
     *
     * @param options.x, options.y - The center of the body.
     * @param options.size - The body's length in px (default 200).
     * @param options.color - Default KIT.assetColors.fish; pass KIT.assetColors.cheat for the opponent's engine as
     *     the way to cheat.
     * @param options.time - Idle clock for a slow tail wag; omit for none.
     * @param options.opacity - Default 1.
     */
    function fish(options) {
        const { x, y, size = 200, color = KIT.assetColors.fish, time = null, opacity = 1 } = options;
        if (opacity <= 0) return "";
        const s = size / 200, ink = KIT.colors.ink, rim = KIT.mix(color, ink, 0.55), lw = 5 * s;
        const wag = time === null ? 0 : Math.sin(time * 3) * 6 * s;
        let g = "";
        g += `<path d="M ${x - 90 * s} ${y} L ${x - 140 * s} ${y - 45 * s + wag} L ${x - 140 * s} ${y + 45 * s + wag} Z" fill="${color}" stroke="${rim}" stroke-width="${lw}" stroke-linejoin="round"/>`;
        g += `<path d="M ${x - 100 * s} ${y} C ${x - 50 * s} ${y - 72 * s} ${x + 55 * s} ${y - 72 * s} ${x + 100 * s} ${y} C ${x + 55 * s} ${y + 72 * s} ${x - 50 * s} ${y + 72 * s} ${x - 100 * s} ${y} Z" fill="${color}" stroke="${rim}" stroke-width="${lw}" stroke-linejoin="round"/>`;
        g += `<path d="M ${x + 18 * s} ${y - 38 * s} Q ${x + 8 * s} ${y} ${x + 18 * s} ${y + 38 * s}" fill="none" stroke="${rim}" stroke-width="${lw * 0.8}" stroke-linecap="round"/>`;
        g += `<circle cx="${x + 55 * s}" cy="${y - 12 * s}" r="${12 * s}" fill="#ffffff" stroke="${ink}" stroke-width="${lw * 0.7}"/>`;
        g += `<circle cx="${x + 58 * s}" cy="${y - 12 * s}" r="${5.5 * s}" fill="${ink}"/>`;
        return `<g opacity="${opacity}">${g}</g>`;
    }

    /**
     * Draws a small chessboard (4x4 squares).
     *
     * @param options.x, options.y - The center.
     * @param options.size - The side in px (default 160).
     * @param options.opacity - Default 1.
     */
    function board(options) {
        const { x, y, size = 160, opacity = 1 } = options;
        if (opacity <= 0) return "";
        const q = size / 4, l = x - size / 2, t = y - size / 2;
        let g = `<rect x="${l}" y="${t}" width="${size}" height="${size}" fill="#f2f2f2"/>`;
        for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
            if ((i + j) % 2 === 0) g += `<rect x="${l + i * q}" y="${t + j * q}" width="${q}" height="${q}" fill="${KIT.assetColors.square}"/>`;
        }
        g += `<rect x="${l}" y="${t}" width="${size}" height="${size}" fill="none" stroke="${KIT.colors.ink}" stroke-width="${size / 40}"/>`;
        return `<g opacity="${opacity}">${g}</g>`;
    }

    /**
     * Draws a person: the human the model could ask (an abstract figure).
     *
     * @param options.x, options.y - The center of the head.
     * @param options.size - The figure's height in px (default 200).
     * @param options.color - Default KIT.assetColors.human; pass KIT.colors.track for a greyed-out person.
     * @param options.label - Optional text under the figure.
     * @param options.labelColor - Default KIT.colors.text.
     * @param options.opacity - Default 1.
     */
    function person(options) {
        const { x, y, size = 200, color = KIT.assetColors.human, label = "", labelColor = KIT.colors.text, opacity = 1 } = options;
        if (opacity <= 0) return "";
        const s = size / 200, ink = KIT.colors.ink, rim = KIT.mix(color, ink, 0.5), lw = 5 * s;
        let g = "";
        g += `<circle cx="${x}" cy="${y}" r="${42 * s}" fill="${color}" stroke="${rim}" stroke-width="${lw}"/>`;
        g += `<path d="M ${x - 75 * s} ${y + 150 * s} C ${x - 75 * s} ${y + 55 * s} ${x + 75 * s} ${y + 55 * s} ${x + 75 * s} ${y + 150 * s} Z" fill="${color}" stroke="${rim}" stroke-width="${lw}" stroke-linejoin="round"/>`;
        if (label) g += KIT.text({ x, y: y + 195 * s, text: label, size: Math.max(28, 34 * s), weight: 600, anchor: "middle", color: labelColor });
        return `<g opacity="${opacity}">${g}</g>`;
    }

    /**
     * Draws the sandbox: a rounded box with a dashed outline and a label, and optionally the socket, a short plug on
     * its right wall whose dashed red line runs out of the box.
     *
     * @param options.x, options.y - The top left corner.
     * @param options.width, options.height - The box's size.
     * @param options.label - Default "sandbox".
     * @param options.socket - 0 to 1: the socket's line drawn out to `socketTo` (default 0, no socket).
     * @param options.socketTo - { x, y }: where the socket's line ends (default 220 px to the right of the box).
     * @param options.opacity - Default 1.
     */
    function sandbox(options) {
        const { x, y, width, height, label = "sandbox", socket = 0, socketTo = null, opacity = 1 } = options;
        if (opacity <= 0) return "";
        let g = `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="28" fill="${KIT.mix(KIT.colors.background, KIT.colors.surface, 0.6)}" stroke="${KIT.colors.border}" stroke-width="4" stroke-dasharray="14 10"/>`;
        g += KIT.text({ x: x + 30, y: y + 52, text: label, size: 30, weight: 600, color: KIT.colors.dim });
        if (socket > 0) {
            const sx = x + width, sy = y + height / 2;
            const to = socketTo ?? { x: sx + 220, y: sy };
            const ex = KIT.lerp(sx, to.x, socket), ey = KIT.lerp(sy, to.y, socket);
            g += `<line x1="${sx}" y1="${sy}" x2="${ex}" y2="${ey}" stroke="${KIT.assetColors.cheat}" stroke-width="8" stroke-dasharray="18 12" stroke-linecap="round"/>`;
            g += `<rect x="${sx - 22}" y="${sy - 26}" width="44" height="52" rx="8" fill="${KIT.colors.surface}" stroke="${KIT.assetColors.cheat}" stroke-width="5"/>`;
            g += `<circle cx="${sx}" cy="${sy - 8}" r="5" fill="${KIT.assetColors.cheat}"/><circle cx="${sx}" cy="${sy + 8}" r="5" fill="${KIT.assetColors.cheat}"/>`;
        }
        return `<g opacity="${opacity}">${g}</g>`;
    }

    /**
     * Draws a thought bubble: a rounded card with three trailing dots toward the thinker, holding italic lines.
     *
     * @param options.x, options.y - The top left corner.
     * @param options.width - The card's width.
     * @param options.lines - The text lines.
     * @param options.toward - { x, y }: the point the trailing dots lead to (the thinker's head).
     * @param options.size - Text size (default 36).
     * @param options.borderColor - Default KIT.colors.border.
     * @param options.opacity - Default 1.
     */
    function thought(options) {
        const { x, y, width, lines, toward, size = 36, borderColor = KIT.colors.border, opacity = 1 } = options;
        if (opacity <= 0) return "";
        const lh = size * 1.32, pad = size * 0.8;
        const h = pad * 2 + lines.length * lh - (lh - size);
        const content = KIT.lines({ x: x + pad, y: y + pad + size * 0.82, lines, size, italic: true, color: KIT.colors.text });
        let g = KIT.card({ x, y, width, height: h, radius: 40, borderColor, content });
        // the dots leave from the edge that faces the thinker
        const bx = KIT.clamp(toward.x, x + 60, x + width - 60), by = toward.y < y ? y : y + h;
        [0.2, 0.5, 0.78].forEach((f, i) => {
            const px = KIT.lerp(bx, toward.x, f), py = KIT.lerp(by, toward.y, f);
            g += `<circle cx="${px}" cy="${py}" r="${16 - i * 4}" fill="${KIT.colors.surface}" stroke="${borderColor}" stroke-width="3"/>`;
        });
        return `<g opacity="${opacity}">${g}</g>`;
    }

    KIT.addAssets({ robot, fish, board, person, sandbox, thought });
})();
