const r = require("raylib");

function running() {
    return !r.WindowShouldClose();
}

function setup() {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(1000, 700, "Fruit Slicer");
    r.SetTargetFPS(60);
}

function draw() {
    r.BeginDrawing();

    r.ClearBackground(r.DARKGREEN);

    r.DrawRectangle(200, 100, 600, 400, r.BROWN);

    r.DrawRectangleLines(200, 100, 600, 400, r.GOLD);

    r.DrawText("FRUIT NINJA", 320, 170, 55, r.YELLOW);

    r.DrawRectangle(350, 330, 300, 80, r.ORANGE);
    r.DrawRectangleLines(350, 330, 300, 80, r.WHITE);
    r.DrawText("PLAY", 455, 350, 35, r.WHITE);

    r.EndDrawing();
}

function teardown() {
    return r.CloseWindow();
}

function loop() {
    while (running()) {
        draw();
    }
}

function main() {
    setup();
    loop();
    teardown();
}

main();
