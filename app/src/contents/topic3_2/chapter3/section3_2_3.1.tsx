import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_1_1 } from '../figures/Figures';

export default function ExponentialFunction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                本章では、実数の指数関数・三角関数・対数関数を複素数に拡張します。拡張された関数は正則であり、実数のときにはなかった周期性や多価性といった新しい性質をもちます。本節では、すべての出発点となる指数関数を定義します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">指数関数を複素数へ拡張するとき、守りたい性質は2つあります。実数の上では元の <InlineMath math="e^x" /> と一致すること、そして指数法則が成り立つことです。指数法則を認めれば <InlineMath math="e^{x+iy}" /> は <InlineMath math="e^x" /> と <InlineMath math="e^{iy}" /> の積になるはずなので、残るのは純虚数の場合をどう定めるかです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">指数関数の定義と性質</h2>

            <p>
                実数の指数関数 <InlineMath math="e^x" /> と三角関数 <InlineMath math="\cos y" />、<InlineMath math="\sin y" /> を組み合わせて、複素指数関数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.1-1 (複素指数関数)">
                <p><InlineMath math="z = x + iy" /> に対し</p>
                <BlockMath math="e^z = e^x(\cos y + i\sin y)" />
                <p className="mt-2">と定め、これを<b>指数関数（exponential function）</b>という。<InlineMath math="\exp z" /> とも書く。<InlineMath math="z" /> が実数（<InlineMath math="y = 0" />）なら、実数の指数関数 <InlineMath math="e^x" /> と一致する。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (指数関数の値)">
                <p>定義より <InlineMath math="e^{i\pi} = \cos\pi + i\sin\pi = -1" />、すなわち <InlineMath math="e^{i\pi} + 1 = 0" /> である（<b>オイラーの等式（Euler's identity）</b>）。また</p>
                <BlockMath math="\begin{aligned} e^{1 + i\pi/2} &= e\left(\cos\frac{\pi}{2} + i\sin\frac{\pi}{2}\right) = ei, \\ e^{\log 2 + i\pi/3} &= 2\left(\frac{1}{2} + \frac{\sqrt{3}}{2}i\right) = 1 + \sqrt{3}i \end{aligned}" />
                <p className="mt-2">である。ここで <InlineMath math="\log" /> は正の実数の自然対数を表す。</p>

            </ContentBox>

            <p>
                この定義が「正しい拡張」であることは、次の性質によって裏づけられます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (指数関数の基本性質)">
                <p>(1) <InlineMath math="e^z" /> は整関数であり、<InlineMath math="(e^z)' = e^z" /> である。</p>
                <p className="mt-2">(2) 任意の <InlineMath math="z, w \in \mathbb{C}" /> に対して</p>
                <BlockMath math="e^{z + w} = e^z e^w" />
                <p>が成り立つ（指数法則）。</p>
                <p className="mt-2">(3) <InlineMath math="|e^z| = e^{\mathrm{Re}\, z}" /> であり、とくに <InlineMath math="e^z \neq 0" /> である。また <InlineMath math="\overline{e^z} = e^{\overline{z}}" />、<InlineMath math="1/e^z = e^{-z}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="u = e^x\cos y" />、<InlineMath math="v = e^x\sin y" /> は <InlineMath math="C^1" /> 級であり、</p>
                <BlockMath math="u_x = e^x\cos y = v_y, \qquad u_y = -e^x\sin y = -v_x" />
                <p className="mt-2">なので C-R 方程式を満たす。Theorem 2.4-2 より <InlineMath math="e^z" /> は <InlineMath math="\mathbb{C}" /> 上で正則で、<InlineMath math="(e^z)' = u_x + iv_x = e^x\cos y + ie^x\sin y = e^z" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="z = x + iy" />、<InlineMath math="w = s + it" /> とすると、実数の指数法則と Proposition 1.2-2 より</p>
                <BlockMath math="\begin{aligned} e^z e^w &= e^x e^s(\cos y + i\sin y)(\cos t + i\sin t) \\ &= e^{x + s}\bigl(\cos(y + t) + i\sin(y + t)\bigr) \\ &= e^{z + w} \end{aligned}" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(3) <InlineMath math="|e^z| = e^x|\cos y + i\sin y| = e^x > 0" /> である。<InlineMath math="\overline{e^z} = e^x(\cos y - i\sin y) = e^x(\cos(-y) + i\sin(-y)) = e^{\overline{z}}" /> であり、(2) より <InlineMath math="e^z e^{-z} = e^0 = 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                <InlineMath math="y" /> だけの式として読み直すと、極形式の便利な書き方が得られます。
            </p>

            <ContentBox type="remark" title="オイラーの公式と極形式">
                <p>定義で <InlineMath math="x = 0" /> とおくと <b>オイラーの公式（Euler's formula）</b> <InlineMath math="e^{i\theta} = \cos\theta + i\sin\theta" /> が得られます。これにより極形式は <InlineMath math="z = re^{i\theta}" /> と簡潔に書け、Proposition 1.2-2 の積の公式は指数法則 <InlineMath math="re^{i\theta} \cdot se^{i\varphi} = rse^{i(\theta + \varphi)}" /> に、ド・モアブルの定理は <InlineMath math="(e^{i\theta})^n = e^{in\theta}" /> になります。以後この表記を自由に用います。</p>
                <p className="mt-2">なお、実数の指数関数は冪級数 <InlineMath math="\sum x^n/n!" /> でも表されました。複素指数関数も <InlineMath math="e^z = \sum z^n/n!" /> と表されますが、これは Chapter 5 のテイラー展開を用いて Example 5.4-1 で示します。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでで、微分しても形が変わらないことと指数法則という、実数のときと同じ性質が確かめられました。次に調べるのは、実数のときにはなかった性質です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">周期性と写像</h2>

            <p>
                実数の指数関数は単調増加で1対1でしたが、複素指数関数は周期をもちます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.1-2 (指数関数の周期性)">
                <p><InlineMath math="e^z = 1" /> であるための必要十分条件は、ある整数 <InlineMath math="k" /> により <InlineMath math="z = 2k\pi i" /> と書けることである。したがって <InlineMath math="e^z = e^w" /> であるための必要十分条件は <InlineMath math="z - w \in 2\pi i\mathbb{Z} = \{2k\pi i \mid k \in \mathbb{Z}\}" /> であり、とくに <InlineMath math="e^{z + 2\pi i} = e^z" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z = x + iy" /> で <InlineMath math="e^z = 1" /> とすると、<InlineMath math="|e^z| = e^x = 1" /> より <InlineMath math="x = 0" /> であり、<InlineMath math="\cos y + i\sin y = 1" /> より <InlineMath math="\cos y = 1" />、<InlineMath math="\sin y = 0" /> である。これは <InlineMath math="y = 2k\pi" />（<InlineMath math="k \in \mathbb{Z}" />）と同値である。逆に <InlineMath math="e^{2k\pi i} = \cos 2k\pi + i\sin 2k\pi = 1" /> である。後半は、指数法則より <InlineMath math="e^z = e^{z - w}e^w" /> であり <InlineMath math="e^w \neq 0" /> なので、<InlineMath math="e^z = e^w" /> と <InlineMath math="e^{z - w} = 1" /> が同値であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                周期性のため、指数関数の振る舞いは幅 <InlineMath math="2\pi" /> の帯の上で調べれば十分です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (帯状領域の写像)">
                <p><InlineMath math="S = \{z \mid -\pi < \mathrm{Im}\, z \le \pi\}" /> とする。<InlineMath math="e^z" /> は <InlineMath math="S" /> を <InlineMath math="\mathbb{C} \setminus \{0\}" /> の上へ1対1に写す。さらに、水平線 <InlineMath math="\mathrm{Im}\, z = y_0" /> は原点から角 <InlineMath math="y_0" /> の方向に出る半直線（原点を除く）に写り、<InlineMath math="S" /> 内の垂直な線分 <InlineMath math="\{x_0 + iy \mid -\pi < y \le \pi\}" /> は原点を中心とする半径 <InlineMath math="e^{x_0}" /> の円周に写る。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \neq 0" /> を任意にとり、<InlineMath math="\theta = \mathrm{Arg}\, w \in (-\pi, \pi]" /> とおくと、<InlineMath math="z = \log|w| + i\theta \in S" /> に対して <InlineMath math="e^z = |w|e^{i\theta} = w" /> である。よって全射である。<InlineMath math="z_1, z_2 \in S" /> で <InlineMath math="e^{z_1} = e^{z_2}" /> なら、Theorem 3.1-2 より <InlineMath math="z_1 - z_2 = 2k\pi i" /> であるが、<InlineMath math="|\mathrm{Im}(z_1 - z_2)| < 2\pi" /> なので <InlineMath math="k = 0" /> であり、単射である。水平線上では <InlineMath math="e^{x + iy_0} = e^x e^{iy_0}" /> であり、<InlineMath math="x" /> が実数全体を動くと <InlineMath math="e^x" /> は正の実数全体を動くので、像は方向 <InlineMath math="e^{iy_0}" /> の半直線である。垂直な線分上では <InlineMath math="|e^{x_0 + iy}| = e^{x_0}" /> で、偏角 <InlineMath math="y" /> が <InlineMath math="(-\pi, \pi]" /> 全体を動くので、像は半径 <InlineMath math="e^{x_0}" /> の円周全体である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題から、長方形のような図形の像も読み取れます。
            </p>

            <ContentBox type="example" title="Example 3.1-2 (長方形の像)">
                <p>長方形 <InlineMath math="\{x + iy \mid 0 \le x \le 1,\ 0 \le y \le \pi/2\}" /> の像を求める。<InlineMath math="e^{x + iy} = e^x e^{iy}" /> の絶対値は <InlineMath math="e^x \in [1, e]" />、偏角は <InlineMath math="y \in [0, \pi/2]" /> なので、像は</p>
                <BlockMath math="\{w \mid 1 \le |w| \le e,\ 0 \le \arg w \le \pi/2\}" />
                <p className="mt-2">すなわち第1象限にある円環 <InlineMath math="1 \le |w| \le e" /> の4分の1である。長方形の縦の辺は円弧に、横の辺は半径方向の線分に写る。直交する2本の線分が、直交する円弧と線分に写っていることに注意する。この角度の保存は Chapter 8 の等角写像の典型例である。</p>

            </ContentBox>

            <Figure label="Figure 3.1-1" caption={<>指数関数による長方形の像。長方形 <InlineMath math="0\le x\le1,\ 0\le y\le\pi/2" /> は、第1象限にある円環 <InlineMath math="1\le|w|\le e" /> の4分の1に写る。</>}>
                <Fig3_1_1 />
            </Figure>

            <p className="leading-relaxed">複素指数関数は、横方向の移動を拡大や縮小に、縦方向の移動を回転に変えます。この対応を頭に入れておくと、対数や累乗の多価性がなぜ生じるのかも理解しやすくなります。</p>
            <p className="leading-relaxed">ここで一度、定義と性質の関係を振り返っておきます。</p>

            <p>
                本節の要点をまとめます。
            </p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数関数は <InlineMath math="e^{x + iy} = e^x(\cos y + i\sin y)" /> で定義され、整関数で <InlineMath math="(e^z)' = e^z" /> を満たす。</li>
                    <li>指数法則 <InlineMath math="e^{z + w} = e^z e^w" /> と <InlineMath math="|e^z| = e^{\mathrm{Re}\, z}" /> が成り立ち、<InlineMath math="e^z" /> は <InlineMath math="0" /> にならない。</li>
                    <li>オイラーの公式により極形式は <InlineMath math="z = re^{i\theta}" /> と書ける。</li>
                    <li><InlineMath math="e^z" /> は周期 <InlineMath math="2\pi i" /> をもち、帯 <InlineMath math="-\pi < \mathrm{Im}\, z \le \pi" /> を <InlineMath math="\mathbb{C} \setminus \{0\}" /> の上へ1対1に写す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
