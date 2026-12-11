import { Application, Assets, Point, Sprite, Text } from "pixi.js";
import { Spring } from "./spring";
import { Card } from "./card";
import { getConstants, setConstant } from "./constants";
import { panelShow } from ".";
import { Star } from "./star";
import { getSplashText } from "./splash-text";
import { degToRad } from "./math-helper";

const TAGS_SPACING = 200;

(async () => {
  // Create a new application
  const app = new Application();

  await Assets.load({
    src: `${import.meta.env.BASE_URL}fonts/JetBrainsMono-Light.ttf`,
    data: {
      family: "JetBrains Mono", // optional
    },
  });

  // Initialize the application
  await app.init({ background: "#18161d", resizeTo: window });

  // Append the application canvas to the document body
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  const springTexture = await Assets.load(
    `${import.meta.env.BASE_URL}assets/rope_base.png`,
  );
  const starTexture = await Assets.load(
    `${import.meta.env.BASE_URL}assets/star.png`,
  );

  setConstant("screenWidth", app.screen.width);
  setConstant("screenHeight", app.screen.height);

  const springs: Spring[] = [
    new Spring(
      springTexture,
      new Point(getConstants().screenWidth / 2 + -200, 0),
      {
        rest_length: 50 + Math.random() * 50,
        resistance: 0.1,
        stiffness: 0.01,
      },
      1,
      "about-me-panel",
    ),
    new Spring(
      springTexture,
      new Point(getConstants().screenWidth / 2 + 0, 0),
      {
        rest_length: 50 + Math.random() * 50,
        resistance: 0.1,
        stiffness: 0.01,
      },
      1,
      "pcs-panel",
    ),
    new Spring(
      springTexture,
      new Point(getConstants().screenWidth / 2 + 200, 0),
      {
        rest_length: 50 + Math.random() * 50,
        resistance: 0.1,
        stiffness: 0.01,
      },
      1,
      "music-panel",
    ),
  ];

  const cards: Card[] = [
    new Card(
      await Assets.load(`${import.meta.env.BASE_URL}assets/card_about_me.png`),
      springs[0],
      30,
      {
        x: 0.5,
        y: 0.3,
      },
      20,
      {
        scale: 0.5,
      },
    ),
    new Card(
      await Assets.load(
        `${import.meta.env.BASE_URL}assets/card_pcs_studio.png`,
      ),
      springs[1],
      30,
      {
        x: 0.5,
        y: 0.3,
      },
      20,
      {
        scale: 0.5,
      },
    ),
    new Card(
      await Assets.load(`${import.meta.env.BASE_URL}assets/card_music.png`),
      springs[2],
      30,
      {
        x: 0.5,
        y: 0.3,
      },
      20,
      {
        scale: 0.5,
      },
    ),
  ];

  const logoText = new Sprite(
    await Assets.load(`${import.meta.env.BASE_URL}assets/logo_text.png`),
  );
  logoText.anchor = 0.5;
  logoText.zIndex = -1;

  const splashText = new Text({
    text: getSplashText(),
    style: {
      fill: "#e6e65a",
      fontSize: 16,
      fontFamily: "JetBrains Mono",
    },
    anchor: 0.5,
  });
  splashText.rotation = degToRad(-10);

  // Add the bunny to the stage
  springs.forEach((spring) => {
    app.stage.addChild(spring);
  });
  cards.forEach((card) => {
    app.stage.addChild(card);
  });
  app.stage.addChild(logoText);
  app.stage.addChild(splashText);

  // Listen for animate update
  let starTimeCounter = 0;
  let timeCounter = 0;

  app.ticker.add((time) => {
    setConstant("screenWidth", app.screen.width);
    setConstant("screenHeight", app.screen.height);

    const dt = time.deltaTime * getConstants().timeScale;
    timeCounter += dt;

    // Update springs
    springs.forEach((spring, idx) => {
      spring.point_1.x =
        (idx - (springs.length - 1) / 2) * TAGS_SPACING +
        getConstants().screenWidth / 2;
      spring.point_1.y =
        document.getElementById(spring.linkedPanel)?.getBoundingClientRect()
          .bottom || 0;

      spring.update(dt);

      if (spring.getLength() > 400 && spring.dragging) {
        panelShow(spring.linkedPanel);
      }
    });

    // Update cards
    cards.forEach((card, _idx) => {
      card.update(dt);
    });

    // Clone the stars
    starTimeCounter += dt;
    if (starTimeCounter > (Math.random() + 1) * 10) {
      starTimeCounter = 0;
      const star = new Star(starTexture);
      app.stage.addChild(star);
    }

    // Move logo & spalsh text
    logoText.position.x = getConstants().screenWidth / 2;
    logoText.position.y = getConstants().screenHeight / 2;
    splashText.position.x = getConstants().screenWidth / 2 + 160;
    splashText.position.y = getConstants().screenHeight / 2 + 20;
    splashText.scale = 1 + Math.sin(timeCounter / 20) * 0.02;
  });
})();
