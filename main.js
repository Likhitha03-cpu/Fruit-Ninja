const r = require("raylib");

function setup(world) {
    r.SetTraceLogLevel(r.LOG_NONE);

    r.InitWindow(world.screen.width, world.screen.height, world.screen.title);

    r.SetTargetFPS(world.screen.fps);
}

function drawMenu(world) {
    r.ClearBackground(world.screen.backgroundColor);

    r.DrawRectangle(
        world.panel.x,
        world.panel.y,
        world.panel.width,
        world.panel.height,
        world.panel.backgroundColor,
    );

    r.DrawRectangleLines(
        world.panel.x,
        world.panel.y,
        world.panel.width,
        world.panel.height,
        world.panel.borderColor,
    );

    r.DrawText(
        world.title.text,
        world.title.x,
        world.title.y,
        world.title.size,
        world.title.color,
    );

    r.DrawRectangle(
        world.button.x,
        world.button.y,
        world.button.width,
        world.button.height,
        world.button.backgroundColor,
    );

    r.DrawRectangleLines(
        world.button.x,
        world.button.y,
        world.button.width,
        world.button.height,
        world.button.borderColor,
    );

    r.DrawText(
        world.button.text,
        world.button.textX,
        world.button.textY,
        world.button.textSize,
        world.button.textColor,
    );
}

function drawGame(world) {
    r.ClearBackground(world.screen.backgroundColor);

    r.DrawText(
        world.game.modeText,
        world.game.modeX,
        world.game.modeY,
        world.game.fontSize,
        world.game.textColor,
    );

    r.DrawText(
        "SCORE",
        world.game.scoreX,
        world.game.scoreY,
        world.game.fontSize,
        world.game.textColor,
    );

    r.DrawText(
        String(world.game.score),
        world.game.scoreX,
        world.game.scoreY + world.game.lineSpacing,
        world.game.fontSize,
        world.game.scoreColor,
    );

    r.DrawText(
        "LIVES",
        world.game.livesX,
        world.game.livesY,
        world.game.fontSize,
        world.game.textColor,
    );

    r.DrawText(
        String(world.game.lives),
        world.game.livesX,
        world.game.livesY + world.game.lineSpacing,
        world.game.fontSize,
        world.game.livesColor,
    );

    r.DrawText(
        world.game.message,
        world.game.messageX,
        world.game.messageY,
        world.game.messageSize,
        world.game.textColor,
    );
}

function draw(world) {
    r.BeginDrawing();

    if (world.gameState === "menu") {
        drawMenu(world);
    } else if (world.gameState === "playing") {
        drawGame(world);
    }

    r.EndDrawing();
}

function update(world) {
    const mousePosition = r.GetMousePosition();

    const isMouseOverButton = r.CheckCollisionPointRec(mousePosition, {
        x: world.button.x,
        y: world.button.y,
        width: world.button.width,
        height: world.button.height,
    });

    if (
        world.gameState === "menu" &&
        isMouseOverButton &&
        r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)
    ) {
        world.gameState = "playing";
    }
}

function loop(world) {
    while (!r.WindowShouldClose()) {
        update(world);
        draw(world);
    }
}

function teardown() {
    r.CloseWindow();
}

function main() {
    const world = {
        screen: {
            width: 1000,
            height: 700,
            fps: 60,
            title: "Fruit Slicer",
            backgroundColor: r.DARKGREEN,
        },

        panel: {
            x: 200,
            y: 100,
            width: 600,
            height: 400,
            backgroundColor: r.BROWN,
            borderColor: r.GOLD,
        },

        title: {
            text: "FRUIT SLICER",
            x: 320,
            y: 170,
            size: 55,
            color: r.YELLOW,
        },

        button: {
            x: 350,
            y: 330,
            width: 300,
            height: 80,
            text: "PLAY",
            textX: 455,
            textY: 350,
            textSize: 35,
            backgroundColor: r.ORANGE,
            borderColor: r.WHITE,
            textColor: r.WHITE,
        },

        game: {
            score: 0,
            lives: 3,

            scoreX: 40,
            scoreY: 30,

            livesX: 850,
            livesY: 30,

            fontSize: 30,
            lineSpacing: 40,

            modeText: "CLASSIC MODE",
            modeX: 390,
            modeY: 150,

            message: "Get ready to slice fruits!",
            messageX: 300,
            messageY: 350,
            messageSize: 25,

            textColor: r.WHITE,
            scoreColor: r.YELLOW,
            livesColor: r.RED,
        },

        gameState: "menu",
    };

    setup(world);
    loop(world);
    teardown();
}

main();
