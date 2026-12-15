const r = require("raylib");

function setup(world) {
    r.SetTraceLogLevel(r.LOG_NONE);

    r.InitWindow(world.screen.width, world.screen.height, "Fruit Ninja");

    r.SetTargetFPS(world.screen.fps);
}

function draw(world) {
    r.BeginDrawing();

    r.ClearBackground(r.DARKGREEN);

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

    r.EndDrawing();
}

function loop(world) {
    while (!r.WindowShouldClose()) {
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
            text: "FRUIT NINJA",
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
    };

    setup(world);
    loop(world);
    teardown();
}

main();
