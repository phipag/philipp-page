import terrain from "./zurich.json";

interface ContourLine {
  readonly level: number;
  readonly elevation: number;
  readonly major: boolean;
  readonly closed: boolean;
  readonly points: readonly number[];
}

const UNITS_PER_KM = 120;
const LAKE_HEIGHT = 406;
const PEAK_HEIGHT = 871;

function project(easting: number, northing: number) {
  return {
    x: ((easting - 2673000) * UNITS_PER_KM) / 1000,
    y: ((1252000 - northing) * UNITS_PER_KM) / 1000,
  };
}

function summit(
  name: string,
  easting: number,
  northing: number,
  meters: number,
  labelSide: "left" | "right" = "right",
) {
  return {
    name,
    labelSide,
    ...project(easting, northing),
    elevation: (meters - LAKE_HEIGHT) / (PEAK_HEIGHT - LAKE_HEIGHT),
  };
}

export const RELIEF = {
  width: 15 * UNITS_PER_KM,
  height: 12 * UNITS_PER_KM,
  unitsPerKm: UNITS_PER_KM,
  office: project(2682826.125, 1246213.172),
  peaks: [
    summit("Uetliberg", 2679588.313, 1244824.156, PEAK_HEIGHT),
    summit("Zürichberg", 2685189.5, 1248933.5, 675.55),
    summit("Adlisberg", 2687305.563, 1247241.281, 701.22, "left"),
  ],
  lake: terrain.lake,
  levels: 23,
  lines: terrain.lines.map(
    ({ meters, closed, points }): ContourLine => ({
      level: (meters - 420) / 20,
      elevation: (meters - LAKE_HEIGHT) / (PEAK_HEIGHT - LAKE_HEIGHT),
      major: meters % 100 === 0,
      closed,
      points,
    }),
  ),
};
