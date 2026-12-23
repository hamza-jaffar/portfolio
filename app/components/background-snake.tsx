"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

const BONE_COUNT = 68;
const BONE_SPACING = 7;
const POINTER_IDLE_DELAY = 180;
const POINTER_FOLLOW_OFFSET = 38;

export default function BackgroundSnake() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;

    if (!canvasElement) {
      return;
    }

    const canvasContext = canvasElement.getContext("2d");

    if (!canvasContext) {
      return;
    }

    const canvas: HTMLCanvasElement = canvasElement;
    const context: CanvasRenderingContext2D = canvasContext;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bones: Point[] = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pixelRatio = 1;
    let headX = width * 0.72;
    let headY = height * 0.72;
    let heading = Math.PI;
    let targetX = width * 0.28;
    let targetY = height * 0.28;
    let pointerX = headX;
    let pointerY = headY;
    let followingPointer = false;
    let lastPointerMoveAt = 0;
    let nextWanderAt = 0;
    let frame = 0;
    let styleFrame = 0;
    let color = "#d3bb6e";

    for (let index = 0; index < BONE_COUNT; index += 1) {
      bones.push({
        x: headX + Math.cos(heading + Math.PI) * index * BONE_SPACING,
        y: headY + Math.sin(heading + Math.PI) * index * BONE_SPACING,
      });
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    function chooseWanderTarget(now: number) {
      const margin = 52;
      targetX = margin + Math.random() * Math.max(0, width - margin * 2);
      targetY = margin + Math.random() * Math.max(0, height - margin * 2);
      nextWanderAt = now + 1800 + Math.random() * 2600;
    }

    function moveSnake(now: number) {
      if (followingPointer) {
        if (now - lastPointerMoveAt < POINTER_IDLE_DELAY) {
          targetX = pointerX;
          targetY = pointerY + POINTER_FOLLOW_OFFSET;
        } else {
          const orbitAngle = now * 0.0011;
          const orbitRadius = 44 + Math.sin(now * 0.0008) * 6;
          targetX = pointerX + Math.cos(orbitAngle) * orbitRadius;
          targetY = pointerY + Math.sin(orbitAngle) * orbitRadius * 0.82;
        }
      } else if (now >= nextWanderAt) {
        chooseWanderTarget(now);
      }

      const deltaX = targetX - headX;
      const deltaY = targetY - headY;
      const distance = Math.hypot(deltaX, deltaY);

      if (distance > 1) {
        const desiredHeading = Math.atan2(deltaY, deltaX);
        const turn = Math.atan2(
          Math.sin(desiredHeading - heading),
          Math.cos(desiredHeading - heading),
        );
        heading += Math.max(-0.055, Math.min(0.055, turn));
        const speed = followingPointer ? Math.min(14, 3.2 + distance * 0.035) : 1.65;
        headX += Math.cos(heading) * Math.min(speed, distance);
        headY += Math.sin(heading) * Math.min(speed, distance);
      }

      bones[0].x = headX;
      bones[0].y = headY;

      for (let index = 1; index < bones.length; index += 1) {
        const previous = bones[index - 1];
        const bone = bones[index];
        const offsetX = bone.x - previous.x;
        const offsetY = bone.y - previous.y;
        const length = Math.hypot(offsetX, offsetY) || 1;

        bone.x = previous.x + (offsetX / length) * BONE_SPACING;
        bone.y = previous.y + (offsetY / length) * BONE_SPACING;
      }
    }

    function drawSkull(color: string) {
      context.save();
      context.translate(bones[0].x, bones[0].y);
      context.rotate(heading);
      context.strokeStyle = color;
      context.fillStyle = "rgba(22, 21, 17, 0.72)";
      context.lineWidth = 1.7;
      context.lineCap = "round";
      context.lineJoin = "round";

      context.beginPath();
      context.moveTo(-15, -7);
      context.quadraticCurveTo(-12, -21, 1, -18);
      context.quadraticCurveTo(13, -17, 18, -8);
      context.stroke();

      context.beginPath();
      context.moveTo(-17, -8);
      context.quadraticCurveTo(-15, -16, -5, -17);
      context.quadraticCurveTo(8, -20, 17, -9);
      context.lineTo(27, -5);
      context.quadraticCurveTo(32, -3, 31, 1);
      context.lineTo(21, 4);
      context.quadraticCurveTo(13, 12, 4, 11);
      context.lineTo(-8, 8);
      context.quadraticCurveTo(-17, 4, -17, -8);
      context.closePath();
      context.fill();
      context.stroke();

      context.beginPath();
      context.ellipse(1, -6, 5.2, 4, -0.15, 0, Math.PI * 2);
      context.fillStyle = "rgba(10, 10, 8, 0.8)";
      context.fill();
      context.stroke();

      context.beginPath();
      context.moveTo(-4, 7);
      context.quadraticCurveTo(10, 15, 23, 3);
      context.moveTo(-10, 1);
      context.quadraticCurveTo(1, 5, 16, 2);
      context.moveTo(-2, -11);
      context.quadraticCurveTo(2, -8, 6, -10);
      context.moveTo(7, -13);
      context.quadraticCurveTo(12, -11, 14, -8);
      context.moveTo(22, -5);
      context.lineTo(27, -3);
      context.moveTo(23, -1);
      context.lineTo(28, 0);
      context.moveTo(24, 2);
      context.lineTo(28, 2);
      context.moveTo(6, 9);
      context.lineTo(8, 13);
      context.moveTo(12, 7);
      context.lineTo(15, 11);
      context.moveTo(19, 4);
      context.lineTo(22, 7);
      context.moveTo(26, -4);
      context.lineTo(29, -3);
      context.moveTo(-12, -9);
      context.lineTo(-16, -12);
      context.moveTo(-8, -14);
      context.lineTo(-10, -18);
      context.moveTo(-4, 10);
      context.lineTo(-3, 14);
      context.moveTo(2, 11);
      context.lineTo(3, 15);
      context.stroke();
      context.restore();
    }

    function drawSkeleton(color: string, now: number) {
      context.clearRect(0, 0, width, height);
      const renderBones = bones.map((bone, index) => {
        if (index === 0) {
          return bone;
        }

        const before = bones[Math.max(0, index - 1)];
        const after = bones[Math.min(bones.length - 1, index + 1)];
        const tangentX = after.x - before.x;
        const tangentY = after.y - before.y;
        const length = Math.hypot(tangentX, tangentY) || 1;
        const sway = Math.sin(now * 0.0018 - index * 0.16) * Math.min(1, index / 9) * 18;

        return {
          x: bone.x - (tangentY / length) * sway,
          y: bone.y + (tangentX / length) * sway,
        };
      });

      context.save();
      context.strokeStyle = color;
      context.globalAlpha = 0.2;
      context.lineWidth = 8;
      context.shadowColor = color;
      context.shadowBlur = 24;
      context.beginPath();
      context.moveTo(renderBones[0].x, renderBones[0].y);
      for (let index = 1; index < renderBones.length; index += 1) {
        context.lineTo(renderBones[index].x, renderBones[index].y);
      }
      context.stroke();
      context.restore();

      context.save();
      context.strokeStyle = color;
      context.fillStyle = color;
      context.lineCap = "round";
      context.lineJoin = "round";
      context.shadowColor = color;
      context.shadowBlur = 7;

      context.beginPath();
      context.moveTo(renderBones[0].x, renderBones[0].y);
      for (let index = 1; index < renderBones.length; index += 1) {
        context.lineTo(renderBones[index].x, renderBones[index].y);
      }
      context.lineWidth = 1.2;
      context.stroke();

      for (let index = 2; index < bones.length - 1; index += 1) {
        const bone = renderBones[index];
        const before = renderBones[index - 1];
        const after = renderBones[index + 1];
        const angle = Math.atan2(after.y - before.y, after.x - before.x);
        const taper = 1 - index / bones.length;
        const ribLength = 5 + taper * 25;
        const ribSweep = 7 + taper * 8;

        context.save();
        context.translate(bone.x, bone.y);
        context.rotate(angle);
        context.lineWidth = 1.15;

        for (const side of [-1, 1]) {
          context.beginPath();
          context.moveTo(2, side * 0.5);
          context.bezierCurveTo(
            1,
            side * (ribLength * 0.42),
            -ribSweep * 0.3,
            side * ribLength,
            -ribSweep,
            side * (ribLength * 0.92),
          );
          context.quadraticCurveTo(
            -ribSweep * 1.3,
            side * (ribLength * 0.82),
            -ribSweep,
            side * (ribLength * 0.64),
          );
          context.stroke();

          context.save();
          context.globalAlpha = 0.42;
          context.lineWidth = 0.65;
          context.beginPath();
          context.moveTo(0, side * 1.1);
          context.quadraticCurveTo(
            -ribSweep * 0.35,
            side * (ribLength * 0.45),
            -ribSweep * 0.9,
            side * (ribLength * 0.78),
          );
          context.stroke();
          context.restore();

          context.beginPath();
          context.arc(
            -ribSweep,
            side * (ribLength * 0.92),
            1.05 * (0.45 + taper),
            0,
            Math.PI * 2,
          );
          context.fill();
        }

        context.beginPath();
        context.ellipse(0, 0, 3.1 * (0.55 + taper), 2, 0, 0, Math.PI * 2);
        context.fill();

        context.beginPath();
        context.arc(-1, 0, 3.5 * (0.5 + taper), Math.PI * 1.12, Math.PI * 1.88);
        context.moveTo(-1, -2);
        context.lineTo(-3, -7.5 * (0.35 + taper));
        context.lineTo(-5, -9 * (0.35 + taper));
        context.moveTo(-1, 2);
        context.lineTo(-3, 7.5 * (0.35 + taper));
        context.lineTo(-5, 9 * (0.35 + taper));
        context.moveTo(0, -2);
        context.lineTo(1, -4.5 * taper);
        context.moveTo(0, 2);
        context.lineTo(1, 4.5 * taper);
        context.stroke();
        context.restore();
      }

      for (let index = 7; index < bones.length - 3; index += 12) {
        const bone = renderBones[index];
        const after = renderBones[index + 1];
        const angle = Math.atan2(after.y - bone.y, after.x - bone.x);
        context.save();
        context.translate(bone.x, bone.y);
        context.rotate(angle);
        context.beginPath();
        context.arc(0, 0, 2.2, 0, Math.PI * 2);
        context.stroke();
        context.restore();
      }

      for (let index = 6; index < bones.length - 4; index += 9) {
        const bone = renderBones[index];
        const pulse = (Math.sin(now * 0.002 + index) + 1) / 2;
        context.save();
        context.globalAlpha = 0.24 + pulse * 0.42;
        context.shadowBlur = 5 + pulse * 8;
        context.beginPath();
        context.arc(bone.x, bone.y, 1 + pulse * 1.1, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }

      context.restore();
      drawSkull(color);
    }

    function animate(now: number) {
      if (!reducedMotion.matches) {
        moveSnake(now);
      }

      if (styleFrame++ % 30 === 0) {
        color =
          getComputedStyle(document.documentElement)
            .getPropertyValue("--snake-color")
            .trim() || color;
      }

      context.save();
      context.globalAlpha = 0.62;
      drawSkeleton(color, now);
      context.restore();

      if (!reducedMotion.matches) {
        frame = window.requestAnimationFrame(animate);
      }
    }

    function followPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse") {
        return;
      }

      followingPointer = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      lastPointerMoveAt = performance.now();
    }

    function releasePointer() {
      followingPointer = false;
      nextWanderAt = 0;
    }

    resizeCanvas();
    chooseWanderTarget(0);
    frame = window.requestAnimationFrame(animate);
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", followPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", releasePointer);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener("pointerleave", releasePointer);
    };
  }, []);

  return (
    <canvas
      className="background-snake"
      ref={canvasRef}
      aria-hidden="true"
    />
  );
}
