import {Solution as SolutionInterface} from "../../Solution";

export default class Solution implements SolutionInterface {
    readonly year = 2026;
    readonly day = 2;

    calculatePart1(rawData: string): bigint {
        const waypoints: Waypoint[] = rawData.split("").filter(waypoint => isWaypoint(waypoint));
        return new StepCounter().traverseWaypoints(waypoints);
    }

    calculatePart2(rawData: string): bigint {
        const waypoints: Waypoint[] = rawData.split("").filter(waypoint => isWaypoint(waypoint));
        return new StepCounter().maximiseJourneyTime(waypoints);
    }
}

function isWaypoint(maybeWaypoint: string): maybeWaypoint is Waypoint {
    return ["r", "o", "y", "g", "b", "v"].includes(maybeWaypoint);
}

class StepCounter {
    private currentWaypoint: Waypoint = "r";
    private readonly stepsLookup: WaypointTo<WaypointTo<number>> = {
        "r": {"o": 1, "y": 2, "g": 3, "b": 4, "v": 5, "r": 6,},
        "o": {"y": 1, "g": 2, "b": 3, "v": 4, "r": 5, "o": 6,},
        "y": {"g": 1, "b": 2, "v": 3, "r": 4, "o": 5, "y": 6,},
        "g": {"b": 1, "v": 2, "r": 3, "o": 4, "y": 5, "g": 6,},
        "b": {"v": 1, "r": 2, "o": 3, "y": 4, "g": 5, "b": 6,},
        "v": {"r": 1, "o": 2, "y": 3, "g": 4, "b": 5, "v": 6,},
    };
    readonly validWaypoints: Waypoint[] = ["r", "o", "y", "g", "b", "v"];

    private goToWaypoint(waypoint: Waypoint): bigint {
        const steps = this.stepsLookup[this.currentWaypoint][waypoint];

        if (steps === undefined) {
            throw `Invalid start & destination waypoints: ${this.currentWaypoint} -> ${waypoint}`;
        }

        this.currentWaypoint = waypoint;

        return BigInt(steps);
    }

    traverseWaypoints(waypoints: Waypoint[]): bigint {
        let totalSteps = BigInt(0);
        waypoints.forEach(waypoint => {
            const steps = this.goToWaypoint(waypoint);
            totalSteps += steps;
        });

        return totalSteps;
    }

    maximiseJourneyTime(waypoints: Waypoint[]): bigint {
        const counts: WaypointTo<bigint> = {
            "r": BigInt(0),
            "o": BigInt(0),
            "y": BigInt(0),
            "g": BigInt(0),
            "b": BigInt(0),
            "v": BigInt(0),
        };
        let presentWaypoints: Waypoint[] = [];
        waypoints.forEach(waypoint => {
            if (!presentWaypoints.includes(waypoint)) {
                presentWaypoints.push(waypoint);
            }
            const currentCount: bigint = counts[waypoint] ? counts[waypoint] : BigInt(0);
            counts[waypoint] = currentCount + BigInt(1);
        });

        // First calculate the steps only for moving between the same colours
        const sameWaypointSteps = this.validWaypoints
            .map(waypoint => this.calculateStepsForBlockOfSingleWaypoint(counts[waypoint]))
            .reduce((current, next) => current + next, BigInt(0));

        const differentWaypointSteps = this.calculateStepsForDifferentWaypoints(presentWaypoints);

        return sameWaypointSteps + differentWaypointSteps;
    }

    private calculateStepsForBlockOfSingleWaypoint(count: bigint): bigint {
        const total = (count - BigInt(1)) * BigInt(6);

        return total > BigInt(0) ? total : BigInt(0);
    }

    private calculateStepsForDifferentWaypoints(waypoints: Waypoint[]): bigint {
        let currentWaypoint: Waypoint = "r";

        let total: bigint = BigInt(0);
        while (waypoints.length > 0) {
            const furthestAway = this.calculateFurthestAway(currentWaypoint, waypoints);
            total += BigInt(furthestAway.distance);
            currentWaypoint = furthestAway.waypoint;
            waypoints = waypoints.filter(waypoint => waypoint != furthestAway.waypoint);
        }

        return total;
    }

    private calculateFurthestAway(startWaypoint: Waypoint, waypoints: Waypoint[]): { "waypoint": Waypoint, "distance": number, } {
        const furthestAway = {
            "waypoint": startWaypoint,
            "distance": -1,
        };

        waypoints.forEach(waypoint => {
            const distance = this.stepsLookup[startWaypoint][waypoint];

            if (distance != undefined && distance > furthestAway.distance) {
                furthestAway.waypoint = waypoint;
                furthestAway.distance = distance;
            }
        });

        return furthestAway;
    }
}

type Waypoint = "r" | "o"  | "y" | "g" | "b" | "v";

type WaypointTo<Type> = {
    "r": Type
    "o": Type
    "y": Type
    "g": Type
    "b": Type
    "v": Type
}