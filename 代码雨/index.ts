const canvas = document.getElementById("canvas") as HTMLCanvasElement;

const cns = canvas.getContext("2d") as CanvasRenderingContext2D;

canvas.height = screen.availHeight;
canvas.width = screen.availWidth;
const context: string[] = "ocyyskydog221221221".split("");
const arr = Array(Math.ceil(canvas.width / 10)).fill(0);
const ani = () => {
  cns.fillStyle = "rgba(0,0,0,0.05)";
  cns.fillRect(0, 0, canvas.width, canvas.height);
  cns.fillStyle = "#0f0";
  arr.forEach((item, index) => {
    cns.fillText(
      Math.round(Math.random()) === 0
        ? context[Math.floor(Math.random() * context.length)]
        : context[
            Math.floor(Math.random() * context.length)
          ].toLocaleLowerCase(),
      index * 10,
      item + 10,
    );
    arr[index] =
      item >= canvas.height || item > Math.random() * 10000 ? 0 : item + 10;
  });
};

setInterval(ani, 50);
