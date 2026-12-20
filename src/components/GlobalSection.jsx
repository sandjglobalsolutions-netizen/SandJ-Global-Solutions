import React, { useEffect, useRef } from 'react';

export default function GlobalSection() {
  const globeCanvasRef = useRef(null);

  useEffect(() => {
    const globeCanvas = globeCanvasRef.current;
    if (!globeCanvas) return undefined;

    const gctx = globeCanvas.getContext('2d');
    const size = 520;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 192;

    let rotY = -1.35; // Center view toward India & Europe/Asia
    let rotX = 0.28;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let time = 0;
    let animId = null;

    const nodes = [
      { name: 'INDIA — GLOBAL DELIVERY', lat: 20.6, lon: 78.9, primary: true },
    ];
    const geometry = window.globeMapGeometry || { land: [], india: [] };
    const worldLandmasses = geometry.land || [];
    const indiaOutline = geometry.india || [];
    const highlightedArc = 0;

    function latLonToVec(latDeg, lonDeg, r = 1) {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180;
      return {
        x: r * Math.cos(lat) * Math.sin(lon),
        y: -r * Math.sin(lat),
        z: r * Math.cos(lat) * Math.cos(lon),
      };
    }

    function project(v) {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = v.x * cosY + v.z * sinY;
      const z1 = -v.x * sinY + v.z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      return {
        x: cx + x1 * radius,
        y: cy + y2 * radius,
        z: z2,
      };
    }

    function drawWorldMap() {
      worldLandmasses.forEach(({ center, outline }) => {
        const centerPoint = project(latLonToVec(center[0], center[1]));
        if (centerPoint.z <= -0.05) return;

        const visibility = Math.min(1, Math.max(0, (centerPoint.z + 0.05) / 0.35));
        gctx.save();
        gctx.globalAlpha = visibility;
        gctx.beginPath();
        outline.forEach(([lat, lon], index) => {
          const point = project(latLonToVec(lat, lon, 1.003));
          if (index === 0) gctx.moveTo(point.x, point.y);
          else gctx.lineTo(point.x, point.y);
        });
        gctx.closePath();
        gctx.fillStyle = 'rgba(17, 197, 232, 0.11)';
        gctx.strokeStyle = 'rgba(111, 231, 250, 0.48)';
        gctx.lineWidth = 0.9;
        gctx.fill();
        gctx.stroke();
        gctx.restore();
      });
    }

    function drawIndiaMap() {
      if (!indiaOutline.length) return;
      const hub = project(latLonToVec(nodes[0].lat, nodes[0].lon));
      if (hub.z <= -0.05) return;

      const visibility = Math.min(1, Math.max(0, (hub.z + 0.05) / 0.35));
      gctx.save();
      gctx.globalAlpha = visibility;
      gctx.beginPath();
      indiaOutline.forEach(([lat, lon], index) => {
        const point = project(latLonToVec(lat, lon, 1.006));
        if (index === 0) gctx.moveTo(point.x, point.y);
        else gctx.lineTo(point.x, point.y);
      });
      gctx.closePath();
      gctx.fillStyle = 'rgba(17, 197, 232, 0.24)';
      gctx.strokeStyle = 'rgba(111, 231, 250, 0.95)';
      gctx.lineWidth = 1.8;
      gctx.fill();
      gctx.stroke();
      gctx.restore();
    }

    function drawGlobe() {
      gctx.clearRect(0, 0, size, size);

      const grad = gctx.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, radius + 36);
      grad.addColorStop(0, 'rgba(17, 197, 232, 0.14)');
      grad.addColorStop(0.6, 'rgba(11, 27, 53, 0.35)');
      grad.addColorStop(1, 'rgba(7, 21, 45, 0)');
      gctx.fillStyle = grad;
      gctx.beginPath();
      gctx.arc(cx, cy, radius + 36, 0, Math.PI * 2);
      gctx.fill();

      gctx.strokeStyle = 'rgba(17, 197, 232, 0.24)';
      gctx.lineWidth = 1.2;
      gctx.beginPath();
      gctx.arc(cx, cy, radius, 0, Math.PI * 2);
      gctx.stroke();

      drawWorldMap();

      for (let lat = -60; lat <= 60; lat += 20) {
        gctx.beginPath();
        for (let lon = -180; lon <= 180; lon += 6) {
          const p = project(latLonToVec(lat, lon));
          if (lon === -180) gctx.moveTo(p.x, p.y);
          else gctx.lineTo(p.x, p.y);
        }
        gctx.strokeStyle = lat === 0 ? 'rgba(17, 197, 232, 0.18)' : 'rgba(148, 163, 184, 0.09)';
        gctx.lineWidth = lat === 0 ? 1 : 0.7;
        gctx.stroke();
      }

      for (let lon = 0; lon < 180; lon += 20) {
        gctx.beginPath();
        for (let lat = -90; lat <= 90; lat += 6) {
          const p = project(latLonToVec(lat, lon));
          if (lat === -90) gctx.moveTo(p.x, p.y);
          else gctx.lineTo(p.x, p.y);
        }
        gctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
        gctx.lineWidth = 0.7;
        gctx.stroke();

        gctx.beginPath();
        for (let lat = -90; lat <= 90; lat += 6) {
          const p = project(latLonToVec(lat, lon + 180));
          if (lat === -90) gctx.moveTo(p.x, p.y);
          else gctx.lineTo(p.x, p.y);
        }
        gctx.stroke();
      }

      drawIndiaMap();

      const hubVec = latLonToVec(nodes[0].lat, nodes[0].lon);
      nodes.slice(1).forEach((dest, idx) => {
        const destVec = latLonToVec(dest.lat, dest.lon);
        const steps = 40;
        const isHighlighted = idx === highlightedArc % 4;

        gctx.beginPath();
        for (let s = 0; s <= steps; s += 1) {
          const t = s / steps;
          const ix = hubVec.x * (1 - t) + destVec.x * t;
          const iy = hubVec.y * (1 - t) + destVec.y * t;
          const iz = hubVec.z * (1 - t) + destVec.z * t;
          const len = Math.hypot(ix, iy, iz) || 1;
          const lift = 1 + Math.sin(t * Math.PI) * 0.24;
          const p = project({
            x: (ix / len) * lift,
            y: (iy / len) * lift,
            z: (iz / len) * lift,
          });
          if (s === 0) gctx.moveTo(p.x, p.y);
          else gctx.lineTo(p.x, p.y);
        }
        gctx.strokeStyle = isHighlighted ? 'rgba(17, 197, 232, 0.92)' : 'rgba(17, 197, 232, 0.36)';
        gctx.lineWidth = isHighlighted ? 2 : 1.1;
        gctx.stroke();

        const pt = (time * 0.35 + idx * 0.25) % 1;
        const px = hubVec.x * (1 - pt) + destVec.x * pt;
        const py = hubVec.y * (1 - pt) + destVec.y * pt;
        const pz = hubVec.z * (1 - pt) + destVec.z * pt;
        const plen = Math.hypot(px, py, pz) || 1;
        const plift = 1 + Math.sin(pt * Math.PI) * 0.24;
        const pulse = project({
          x: (px / plen) * plift,
          y: (py / plen) * plift,
          z: (pz / plen) * plift,
        });
        if (pulse.z > -0.2) {
          gctx.beginPath();
          gctx.arc(pulse.x, pulse.y, isHighlighted ? 3.5 : 2.3, 0, Math.PI * 2);
          gctx.fillStyle = '#FFFFFF';
          gctx.fill();
        }
      });

      nodes.forEach((node) => {
        const p = project(latLonToVec(node.lat, node.lon));
        const visible = p.z > -0.15;
        const alpha = visible ? Math.min(1, p.z + 0.55) : 0.16;

        if (node.primary && visible) {
          const halo = 8 + Math.sin(time * 3) * 3;
          gctx.beginPath();
          gctx.arc(p.x, p.y, halo, 0, Math.PI * 2);
          gctx.fillStyle = 'rgba(17, 197, 232, 0.22)';
          gctx.fill();
        }

        gctx.beginPath();
        gctx.arc(p.x, p.y, node.primary ? 4.8 : 3.2, 0, Math.PI * 2);
        gctx.fillStyle = node.primary
          ? `rgba(17, 197, 232, ${alpha})`
          : `rgba(255, 255, 255, ${alpha})`;
        gctx.fill();

        if (visible) {
          gctx.font = '700 9.5px Inter, sans-serif';
          gctx.fillStyle = node.primary ? '#11C5E8' : `rgba(226, 232, 240, ${alpha})`;
          const labelWidth = gctx.measureText(node.name).width;
          const placeLabelLeft = p.x + labelWidth + 9 > size;
          gctx.textAlign = placeLabelLeft ? 'right' : 'left';
          gctx.fillText(node.name, p.x + (placeLabelLeft ? -9 : 9), p.y + 3);
          gctx.textAlign = 'left';
        }
      });

      if (!isDragging) {
        rotY += 0.0004;
      }
      time += 0.016;
      animId = requestAnimationFrame(drawGlobe);
    }

    const handlePointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handlePointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      rotY += dx * 0.008;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    globeCanvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    drawGlobe();

    return () => {
      globeCanvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section className="global-section" id="global">
      <div className="container global-grid">
        <div className="reveal">
          <div className="eyebrow dark no-diamond">Global Presence</div>
          <h2 className="section-title light">
            Connecting businesses, talent
            <br />
            and opportunities across borders.
          </h2>

          <p className="global-intro">
            We aim to connect organisations, professionals and business opportunities across
            international markets through recruitment, technology and business solutions.
          </p>

          <div className="hub-box">
            <div className="hub-label">Primary Operations &amp; Talent Delivery Hub</div>
            <h3 className="hub-title">India</h3>
            <p>
              Centralised recruitment management, technology delivery, software development and
              client services operate from India &mdash; our active core hub.
            </p>
          </div>
        </div>

        <div className="globe-wrap reveal">
          <canvas
            id="globeCanvas"
            ref={globeCanvasRef}
            width="520"
            height="520"
            aria-label="Interactive 3D globe with world map and India highlighted as the primary operations hub"
          />
        </div>
      </div>
    </section>
  );
}
