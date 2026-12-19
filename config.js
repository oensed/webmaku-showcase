const WebmakuConfig = {
    engine: {
        targetFps: 60,
        maxEnemyBullets: 3000, //max bullet
        maxPlayerBullets: 200
    },

    player: {
        startX: 359,
        startY: 540,
        spriteSize: 12,
        hitboxSize: 10,
        grazeRadius: 28,
        speed: 5,
        focusSpeed: 2.5,
        shootCooldown: 4,
        bulletSpeed: 12,
        bulletDamage: 3
    },

    boss: {
        startX: 359,
        startY: 160,
        w: 50,
        h: 50,
        maxHp: 500,
        phasesToWin: 5,
        killScore: 1000,
        grazeScore: 10,
        name: 'Hitogui Tako'
    },

    visuals: {
        bgColor: '#090910',
        gridSize: 64,
        gridColor: 'rgba(255, 255, 255, 0.04)',
        centerLineColor: 'rgba(255, 80, 120, 0.12)',
        playerColor: '#ffffff',
        playerStroke: '#ff0000',
        playerBulletColor: 'rgb(107, 49, 49)',
        bossColor: '#ff0000',
        hpBarBg: 'rgba(255, 255, 255, 0.2)',
        hpBarFill: '#ff4466',
        bossSprite: 'tako.gif',
        playerSprite: 'player.png',
    },

    // attack patterns
    updatePatterns(api) {
        const { frame, phase, bx, by, px, py, spawn } = api;
        // boss 1

        if (phase === 0 && frame % 50 === 0) {
            let count = 5;
            count = count + phase * 3;
            for (let i = 0; i < count; i++) {
                const angle = (count * 0.04) + (i * (Math.PI * 2 / count));
                spawn(bx, by, angle, 3.5, 10, '#ff00dd');
            }
            var bulletsInRing = 10;
            bulletsInRing = bulletsInRing + phase * 2;
            for (let i = 0; i < bulletsInRing; i++) {
                const angle = (i * (Math.PI * 2 / bulletsInRing)) + (frame * 0.01);
                spawn(bx, by, angle, 3.0, 10, '#cfcc00');
            }
        }

        // boss 2
        if (phase === 1 || phase === 2) {
            WebmakuConfig.boss.name = 'Karuto shinja';
            WebmakuConfig.visuals.bossSprite = 'karuto.png';
            if (frame % 50 === 0) {
                const aimAngle = Math.atan2(py - by, px - bx);
                const spread = 0.15;
                let count = 5;
                count = count + phase * 3;
                const half = Math.floor(count / 2);
                for (let i = -half; i <= half; i++) {
                    spawn(bx, by, aimAngle + i * spread, 5.0, 12, '#ff0000');
                }
                count = count + phase * 3;
                for (let i = 0; i < count; i++) {
                    const angle = (count * 0.04) + (i * (Math.PI * 2 / count));
                    spawn(bx, by, angle, 3.5, 10, '#ff4800');
                }
                var bulletsInRing = 10;
                bulletsInRing = bulletsInRing + phase * 2;
                for (let i = 0; i < bulletsInRing; i++) {
                    const angle = (i * (Math.PI * 2 / bulletsInRing)) + (frame * 0.01);
                    spawn(bx, by, angle, 3.0, 10, '#cf6e00');
                }
            }
        }


        if (phase === 3) {
            WebmakuConfig.boss.name = "Tenjō no zugaikotsu (spellcard: Spiral of the dead)";
            WebmakuConfig.visuals.bossSprite = 'tnz1.png';
            const count = 8;
            if (frame % 2 === 0) {
                for (let i = 0; i < count; i++) {
                    const angle = (frame * 0.04) + (i * (Math.PI * 2 / count));
                    spawn(bx, by, angle, 3.5, 10, '#ffffff');
                }
            }
        }


        if (phase === 4) {
            WebmakuConfig.boss.name = "Tenjō no zugaikotsu (widow's engagement ring)";
            WebmakuConfig.visuals.bossSprite = 'tnz2.png';
            WebmakuConfig.boss.maxHp = 1500;
            if (frame % 15 === 0) {
                const count = 80;
                for (let i = 0; i < count; i++) {
                    const angle = (frame * 0.01) + (i * (Math.PI * 2 / count));
                    spawn(bx, by, angle, 3.5, 10, '#ffffff');
                }
            }
        }

        if (phase === 5) {
            WebmakuConfig.boss.name = "Tenjō no zugaikotsu (spellcard: final chaos.)";
            WebmakuConfig.visuals.bossSprite = 'tnz3.png';
            for (let i = 0; i < 2; i++) {
                const angle = (frame * 0.04) + (i * (Math.PI * 2 / 2));
                spawn(bx, by, angle, 3.5, 10, '#ffffff');
            }
            if (frame % 50 === 0) {
                const aimAngle = Math.atan2(py - by, px - bx);
                const spread = 0.1;
                let count = 21;
                const half = Math.floor(count / 2);
                for (let i = -half; i <= half; i++) {
                    spawn(bx, by, aimAngle + i * spread, 5.0, 12, '#ffffff');
                }
                for (let i = 0; i < count; i++) {
                    const angle = (count * 0.04) + (i * (Math.PI * 2 / count));
                    spawn(bx, by, angle, 3.5, 10, '#ffffff');
                }
                var bulletsInRing = 10;
                bulletsInRing = bulletsInRing + phase * 2;
                for (let i = 0; i < bulletsInRing; i++) {
                    const angle = (i * (Math.PI * 2 / bulletsInRing)) + (frame * 0.01);
                    spawn(bx, by, angle, 3.0, 10, '#ffffff');
                }
            }
        }
    }
};