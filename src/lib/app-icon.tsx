import { ImageResponse } from "next/og";

/**
 * Ikon aplikasi Fainansu: stempel Sumi minimalis dengan koin klasik Jepang
 * berlubang persegi (Kan'ei Tsūhō) dan aksen titik merah Hinomaru/Hanko
 * di atas kertas Washi (#f6f4ee).
 */
export function renderAppIcon(size: number) {
  const seal = Math.round(size * 0.62);
  const coin = Math.round(size * 0.36);
  const hole = Math.round(size * 0.12);
  const dot = Math.round(size * 0.085);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f6f4ee",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            width: seal,
            height: seal,
            background: "#1c1d1b",
            borderRadius: Math.round(size * 0.16),
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Koin Kan'ei Tsūhō */}
          <div
            style={{
              width: coin,
              height: coin,
              borderRadius: coin,
              border: `${Math.max(2, Math.round(size * 0.028))}px solid #f6f4ee`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: hole,
                height: hole,
                border: `${Math.max(2, Math.round(size * 0.022))}px solid #b59a6a`,
                borderRadius: Math.max(1, Math.round(size * 0.012)),
              }}
            />
          </div>

          {/* Titik merah Hanko / Hinomaru */}
          <div
            style={{
              position: "absolute",
              top: Math.round(seal * 0.14),
              right: Math.round(seal * 0.14),
              width: dot,
              height: dot,
              borderRadius: dot,
              background: "#b83b2b",
            }}
          />
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
