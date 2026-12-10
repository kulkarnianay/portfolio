import GameControl from '/assets/js/GameEnginev1.1/essentials/GameControl.js';
import GameEnvBackground from '/assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '/assets/js/GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '/assets/js/GameEnginev1.1/essentials/LapRace.js';

class ChristmasRace {
    static displayName = "Santa's Snow Circuit";

    constructor(gameEnv) {
        const path = gameEnv.path;

        this.classes = [
            {
                class: GameEnvBackground,
                data: {
                    name: "Snow Track",
                    src: path + "/images/projects/christmas-race/SnowTrack.png"
                }
            },

            {
                class: PlayerDriver,
                data: {
                    id: "santa-sleigh",

                    name: "Santa's Sleigh",

                    src: path + "/images/projects/christmas-race/SnowSleigh.png",

                    SCALE_FACTOR: 8,

                    STEP_FACTOR: 1250,

                    heading: Math.PI / 2,

                    rotateWithHeading: true,

                    INIT_POSITION: {
                        x: 0.50,
                        y: 0.18
                    },

                    pixels: {
                        width: 512,
                        height: 512
                    },

                    orientation: {
                        rows: 1,
                        columns: 1
                    },

                    up: {
                        row: 0,
                        start: 0,
                        columns: 1
                    },

                    hitbox: {
                        widthPercentage: 0.40,
                        heightPercentage: 0.60
                    },

                    keypress: {
                        up: 87,
                        left: 65,
                        down: 83,
                        right: 68
                    },

                    driverPhysics: {
                        maxSpeed: 7,
                        acceleration: 0.14
                    }
                }
            },

            {
                class: LapRace,
                data: {
                    totalLaps: 3,

                    finishLine: {
                        x: 0.50,
                        top: 0.08,
                        bottom: 0.25
                    },

                    checkpoint: {
                        x: 0.50,
                        top: 0.65,
                        bottom: 0.90
                    }
                }
            }
        ];
    }
}

export const gameLevelClasses = [ChristmasRace];
export { GameControl };