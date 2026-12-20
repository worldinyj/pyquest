/**
 * 02_TRD §6.4 미니 터틀 모듈 (minituttle / miniturtle)
 * Pyodide Web Worker 내부에서 실행되며 Canvas 그리기 명령 리스트를 생성합니다.
 */
export const MINITURTLE_PYTHON_SOURCE = `
_MT_MAX_COMMANDS = 5000

_MT_KO_COLORS = {
    "빨강": "#EF4444",
    "빨간색": "#EF4444",
    "주황": "#F97316",
    "주황색": "#F97316",
    "노랑": "#EAB308",
    "노란색": "#EAB308",
    "초록": "#22C55E",
    "초록색": "#22C55E",
    "민트": "#14B8A6",
    "하늘": "#38BDF8",
    "하늘색": "#38BDF8",
    "파랑": "#3B82F6",
    "파란색": "#3B82F6",
    "남색": "#4F46E5",
    "보라": "#A855F7",
    "보라색": "#A855F7",
    "분홍": "#EC4899",
    "분홍색": "#EC4899",
    "갈색": "#92400E",
    "검정": "#1F2937",
    "검은색": "#1F2937",
    "하양": "#FFFFFF",
    "흰색": "#FFFFFF",
}

class _MiniTurtleEngine:
    def __init__(self):
        self.reset_state()

    def reset_state(self):
        self.x = 0.0
        self.y = 0.0
        self.heading_deg = 0.0
        self.pen_down = True
        self.pen_color = "#2B7FFF"
        self.fill_color = "#2B7FFF"
        self.line_width = 3.0
        self.filling = False
        self.fill_points = []
        self.commands = []
        self.used = False

    def _emit(self, cmd):
        self.used = True
        if len(self.commands) < _MT_MAX_COMMANDS:
            self.commands.append(cmd)

    def _normalize_color(self, c):
        if not isinstance(c, str):
            raise TypeError("color()에는 글자(예: 'red', '#2B7FFF', '파랑')를 넣어 주세요.")
        trimmed = c.strip()
        if not trimmed:
            return self.pen_color
        return _MT_KO_COLORS.get(trimmed, trimmed)

    def _move_to(self, nx, ny):
        self.used = True
        ox, oy = self.x, self.y
        self.x = float(nx)
        self.y = float(ny)
        if self.pen_down and (ox != self.x or oy != self.y):
            self._emit({
                "type": "line",
                "x1": round(ox, 2),
                "y1": round(oy, 2),
                "x2": round(self.x, 2),
                "y2": round(self.y, 2),
                "color": self.pen_color,
                "width": self.line_width,
            })
        if self.filling:
            self.fill_points.append([round(self.x, 2), round(self.y, 2)])

    def forward(self, distance):
        d = float(distance)
        rad = _mod_math.radians(self.heading_deg)
        nx = self.x + d * _mod_math.cos(rad)
        ny = self.y + d * _mod_math.sin(rad)
        self._move_to(nx, ny)

    def backward(self, distance):
        self.forward(-float(distance))

    def left(self, angle):
        self.used = True
        self.heading_deg = (self.heading_deg + float(angle)) % 360.0

    def right(self, angle):
        self.used = True
        self.heading_deg = (self.heading_deg - float(angle)) % 360.0

    def penup(self):
        self.used = True
        self.pen_down = False

    def pendown(self):
        self.used = True
        self.pen_down = True

    def color(self, pencolor, fillcolor=None):
        self.used = True
        self.pen_color = self._normalize_color(pencolor)
        self.fill_color = self._normalize_color(fillcolor) if fillcolor is not None else self.pen_color

    def pencolor(self, c):
        self.used = True
        self.pen_color = self._normalize_color(c)

    def fillcolor(self, c):
        self.used = True
        self.fill_color = self._normalize_color(c)

    def pensize(self, width):
        self.used = True
        w = float(width)
        self.line_width = max(1.0, min(24.0, w))

    def goto(self, x, y=None):
        if y is None and isinstance(x, (tuple, list)) and len(x) == 2:
            nx, ny = float(x[0]), float(x[1])
        else:
            nx, ny = float(x), float(y)
        self._move_to(nx, ny)

    def home(self):
        self._move_to(0.0, 0.0)
        self.heading_deg = 0.0

    def begin_fill(self):
        self.used = True
        self.filling = True
        self.fill_points = [[round(self.x, 2), round(self.y, 2)]]

    def end_fill(self):
        self.used = True
        if self.filling and len(self.fill_points) >= 3:
            self._emit({
                "type": "fill",
                "points": self.fill_points[:],
                "color": self.fill_color,
            })
        self.filling = False
        self.fill_points = []

    def circle(self, radius, extent=360.0):
        self.used = True
        r = float(radius)
        ext = float(extent)
        if r == 0.0 or ext == 0.0:
            return
        abs_r = abs(r)
        rad_h = _mod_math.radians(self.heading_deg)
        cx = self.x - r * _mod_math.sin(rad_h)
        cy = self.y + r * _mod_math.cos(rad_h)
        start_angle = rad_h - (_mod_math.pi / 2.0) if r > 0 else rad_h + (_mod_math.pi / 2.0)
        sweep_sign = 1.0 if r > 0 else -1.0
        sweep_rad = sweep_sign * _mod_math.radians(ext)

        full_steps = max(24, min(72, int(abs_r * 0.8)))
        steps = max(8, int(round(full_steps * (abs(ext) / 360.0))))

        for i in range(1, steps + 1):
            ang = start_angle + sweep_rad * (i / steps)
            nx = cx + abs_r * _mod_math.cos(ang)
            ny = cy + abs_r * _mod_math.sin(ang)
            self._move_to(nx, ny)

        self.heading_deg = (self.heading_deg + sweep_sign * ext) % 360.0

    def clear(self):
        self.used = True
        self.commands.clear()
        self._emit({"type": "clear"})

    def reset(self):
        self.reset_state()
        self._emit({"type": "clear"})

    def snapshot_state(self):
        if not self.used:
            return None
        return {
            "x": round(self.x, 2),
            "y": round(self.y, 2),
            "heading": round(self.heading_deg, 2),
            "penDown": self.pen_down,
            "color": self.pen_color,
        }

_mt_engine = _MiniTurtleEngine()

def _build_miniturtle_module(mod_name):
    mod = _types.ModuleType(mod_name)
    mod.forward = _mt_engine.forward
    mod.fd = _mt_engine.forward
    mod.backward = _mt_engine.backward
    mod.bk = _mt_engine.backward
    mod.back = _mt_engine.backward
    mod.left = _mt_engine.left
    mod.lt = _mt_engine.left
    mod.right = _mt_engine.right
    mod.rt = _mt_engine.right
    mod.penup = _mt_engine.penup
    mod.pu = _mt_engine.penup
    mod.up = _mt_engine.penup
    mod.pendown = _mt_engine.pendown
    mod.pd = _mt_engine.pendown
    mod.down = _mt_engine.pendown
    mod.color = _mt_engine.color
    mod.pencolor = _mt_engine.pencolor
    mod.fillcolor = _mt_engine.fillcolor
    mod.pensize = _mt_engine.pensize
    mod.width = _mt_engine.pensize
    mod.goto = _mt_engine.goto
    mod.setpos = _mt_engine.goto
    mod.setposition = _mt_engine.goto
    mod.home = _mt_engine.home
    mod.begin_fill = _mt_engine.begin_fill
    mod.end_fill = _mt_engine.end_fill
    mod.circle = _mt_engine.circle
    mod.clear = _mt_engine.clear
    mod.reset = _mt_engine.reset
    mod.xcor = lambda: round(_mt_engine.x, 2)
    mod.ycor = lambda: round(_mt_engine.y, 2)
    mod.heading = lambda: round(_mt_engine.heading_deg, 2)
    mod.isdown = lambda: _mt_engine.pen_down
    mod.__all__ = [
        "forward", "fd", "backward", "bk", "back",
        "left", "lt", "right", "rt",
        "penup", "pu", "up", "pendown", "pd", "down",
        "color", "pencolor", "fillcolor", "pensize", "width",
        "goto", "setpos", "setposition", "home",
        "begin_fill", "end_fill", "circle", "clear", "reset",
        "xcor", "ycor", "heading", "isdown",
    ]
    return mod

_mod_minituttle = _build_miniturtle_module("minituttle")
_mod_miniturtle = _build_miniturtle_module("miniturtle")
`;
