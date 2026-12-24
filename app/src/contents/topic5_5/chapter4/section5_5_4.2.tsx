import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigContraction } from '../figures/Figures';

export default function LipschitzNonlinearity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、ノイズが加法的で、方程式が線形な場合を扱いました。この節では、非線形項 <InlineMath math="F" /> とノイズの係数 <InlineMath math="B" /> が、解に依存する場合に、マイルド解の存在と一意性を示します。非線形性が、リプシッツ連続という穏やかな条件を満たすときは、有限次元の常微分方程式と同じ、ピカールの逐次近似（縮小写像の原理）が使えます。</p>

            <p className="leading-relaxed">ただし、無限次元では、ノイズの係数 <InlineMath math="B" /> が <InlineMath math="L_2^0" /> に値をとることと、半群 <InlineMath math="S(t)" /> の平滑化効果が、重要な役割を果たします。条件を、半群を含めた形で述べます。以下、<InlineMath math="\|S(t)\| \le Me^{\omega t}" /> とします。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">仮定と主定理</h2>

            <p className="leading-relaxed">非線形項 <InlineMath math="F" /> と <InlineMath math="B" /> に、リプシッツ条件と線形増大条件を課します。この 2 つの条件は、常微分方程式の解の存在と一意性の条件と同じ形をしていて、無限次元でも同じ役割を果たします。</p>

            <ContentBox type="definition" title="Definition 4.2-1 (リプシッツ条件)">
                <p>方程式 <InlineMath math="dX = (AX + F(X))\,dt + B(X)\,dW" /> について、次の条件を<b>リプシッツ条件（Lipschitz condition）</b>という。ある <InlineMath math="L > 0" /> と <InlineMath math="\ell \in L^2(0, T)" /> が存在して、すべての <InlineMath math="x, y \in H" />、<InlineMath math="t \in (0, T]" /> について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\|F(x) - F(y)\| \le L\|x - y\|, \\ &\|F(x)\| \le L(1 + \|x\|) \end{aligned}" />
                <BlockMath math="\begin{aligned} &\|S(t)(B(x) - B(y))\|_{L_2^0} \le \ell(t)\|x - y\|, \\ &\|S(t)B(x)\|_{L_2^0} \le \ell(t)(1 + \|x\|) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (熱方程式の条件の確認)">
                <p><InlineMath math="H = L^2(0, \pi)" />、<InlineMath math="A = \dfrac{\partial^2}{\partial x^2}" />（ディリクレ条件）、<InlineMath math="Q = I" /> とする。<InlineMath math="F(x) = \sin x" />（各点ごとに <InlineMath math="\sin" /> をとる作用素）は、<InlineMath math="|\sin a - \sin b| \le |a - b|" /> から、<InlineMath math="L = 1" /> のリプシッツ条件を満たす。<InlineMath math="B(x) = \langle x, e_1 \rangle I" />（恒等作用素の、<InlineMath math="\langle x, e_1 \rangle" /> 倍）は、<InlineMath math="S(t)(B(x) - B(y)) = \langle x - y, e_1 \rangle S(t)" /> なので、<InlineMath math="\|S(t)(B(x) - B(y))\|_{L_2^0} \le \|S(t)\|_{HS}\|x - y\|" /> となり、<InlineMath math="\displaystyle \ell(t) = \|S(t)\|_{HS} = \left(\displaystyle\sum_ke^{-2k^2t}\right)^{1/2}" /> である。<InlineMath math="\ell^2" /> の積分 <InlineMath math="\displaystyle\int_0^\infty\ell(t)^2e^{-2\lambda t}\, dt = \sum_k\frac{1}{2k^2 + 2\lambda}" /> が有限なので、<InlineMath math="\ell \in L^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この条件のもとで、解の存在と一意性が成り立ちます。</p>

            <p className="leading-relaxed">リプシッツ条件のもとでは、方程式の右辺を表す写像が縮小写像になるので、バナッハの不動点定理でマイルド解が得られます。ただし、時間 <InlineMath math="T" /> が長いと縮小の定数が <InlineMath math="1" /> を超えるため、時間に重みのついたノルムで評価します。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (リプシッツ係数のマイルド解)">
                <p>Definition 4.2-1 の条件を仮定する。このとき、任意の <InlineMath math="\xi \in L^2(\Omega, \mathcal{F}_0; H)" /> に対して、方程式のマイルド解 <InlineMath math="X" /> が、<InlineMath math="\displaystyle\sup_{t \le T}E\|X(t)\|^2 < \infty" /> を満たす予測可能な過程として、一意に存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>予測可能な <InlineMath math="H" /> 値過程の空間 <InlineMath math="\mathcal{X}" /> に、<InlineMath math="\displaystyle \|X\|_\lambda = \displaystyle\sup_{t \le T}e^{-\lambda t}\bigl(E\|X(t)\|^2\bigr)^{1/2}" /> というノルムを入れる。<InlineMath math="\mathcal{X}" /> はこのノルムで完備である（<InlineMath math="L^2(\Omega;H)" /> の完備性による）。<InlineMath math="\lambda" /> は後で選ぶ。</p>
                <p><InlineMath math="X \in \mathcal{X}" /> に対して、マイルド解の右辺を <InlineMath math="\displaystyle \Phi(X)(t) = S(t)\xi + \displaystyle\int_0^tS(t - s)F(X(s))\,ds + \int_0^tS(t - s)B(X(s))\,dW(s)" /> とおく。リプシッツ条件の第 2 の評価と、イトー等長性（Theorem 2.2-1）、半群の評価から、<InlineMath math="\Phi(X) \in \mathcal{X}" /> がわかる（予測可能性は、被積分関数の可測性による）。</p>
                <p><InlineMath math="X, Y \in \mathcal{X}" /> について、<InlineMath math="D(s) = \bigl(E\|X(s) - Y(s)\|^2\bigr)^{1/2}" /> とおく。<InlineMath math="L^2(\Omega;H)" /> のノルムで、第 2 項と第 3 項の差を評価する。第 2 項は、<InlineMath math="M' = Me^{|\omega|T}" /> として、<InlineMath math="\displaystyle M'L\displaystyle\int_0^tD(s)\,ds" /> で、第 3 項は、イトー等長性により <InlineMath math="\displaystyle \left(\displaystyle\int_0^t\ell(t - s)^2D(s)^2\,ds\right)^{1/2}" /> で抑えられる。</p>
                <p><InlineMath math="D(s) \le e^{\lambda s}\|X - Y\|_\lambda" /> を使うと、第 2 項は <InlineMath math="e^{\lambda t}\dfrac{M'L}{\lambda}\|X - Y\|_\lambda" /> 以下、第 3 項は <InlineMath math="\displaystyle e^{\lambda t}\left(\displaystyle\int_0^t\ell(r)^2e^{-2\lambda r}\, dr\right)^{1/2}\|X - Y\|_\lambda" /> 以下となる。したがって、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\|\Phi(X) - \Phi(Y)\|_\lambda \\ &\le \left(\frac{M'L}{\lambda} + \left(\int_0^T\ell(r)^2e^{-2\lambda r}\,dr\right)^{1/2}\right)\|X \\ &\quad - Y\|_\lambda \end{aligned}" />
                <p><InlineMath math="\lambda \to \infty" /> のとき、右辺の係数は <InlineMath math="0" /> に収束する（第 2 項は、優収束定理による）。<InlineMath math="\lambda" /> を十分大きくとれば、係数は <InlineMath math="1" /> 未満で、<InlineMath math="\Phi" /> は <InlineMath math="(\mathcal{X}, \|\cdot\|_\lambda)" /> 上の縮小写像である。バナッハの不動点定理により、不動点（マイルド解）が一意に存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.2-1 は一般的な主張なので、具体例で感触をつかみます。「縮小の定数の数値」を見ます。</p>

            <ContentBox type="example" title="Example 4.2-2 (縮小の定数の数値)">
                <p>Example 4.2-1 の方程式 <InlineMath math="dX = (AX + \sin X)\,dt + \langle X, e_1 \rangle\, dW" /> で、<InlineMath math="M' = 1" />、<InlineMath math="L = 1" /> とする。縮小の係数は、<InlineMath math="\displaystyle \dfrac{1}{\lambda} + \left(\displaystyle\sum_k\frac{1}{2k^2 + 2\lambda}\right)^{1/2}" /> である。</p>
                <p><InlineMath math="\lambda = 1,\ 2,\ 5,\ 10,\ 20" /> のとき、この係数は、約 <InlineMath math="1.734,\ 1.156,\ 0.749,\ 0.573,\ 0.454" /> である。<InlineMath math="\lambda = 5" /> ですでに <InlineMath math="1" /> 未満で、縮小写像になる。したがって、方程式の解が、任意の <InlineMath math="T" /> で一意に存在する。</p>
            </ContentBox>

            <Figure label="Figure 4.2-1" caption={<>Example 4.2-2 の縮小の係数 <InlineMath math="\displaystyle 1/\lambda + \bigl(\sum_k1/(2k^2 + 2\lambda)\bigr)^{1/2}" /> を <InlineMath math="\lambda" /> の関数として描いた図。係数が <InlineMath math="1" /> 未満になる領域が、縮小写像になる <InlineMath math="\lambda" /> の範囲である。<InlineMath math="\lambda = 1,\ 2,\ 5,\ 10,\ 20" /> の値を点で示した。</>}>
                <FigContraction />
            </Figure>

            <p className="leading-relaxed">解が存在すれば、モーメントも評価できます。</p>

            <p className="leading-relaxed">解の存在が分かったあとで、解の大きさを評価します。2 乗モーメントの上界があれば、解が有限時間で発散しないことが分かり、次の節で使う連続性の評価の出発点にもなります。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (二乗モーメントの評価)">
                <p>Theorem 4.2-1 の解 <InlineMath math="X" /> について、<InlineMath math="T" />、<InlineMath math="M" />、<InlineMath math="\omega" />、<InlineMath math="L" />、<InlineMath math="\ell" /> だけで決まる定数 <InlineMath math="C" /> が存在して、次が成り立つ。</p>
                <BlockMath math="\sup_{t \le T}E\|X(t)\|^2 \le C\,(1 + E\|\xi\|^2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>マイルド解の公式から、<InlineMath math="\displaystyle \bigl(E\|X(t)\|^2\bigr)^{1/2} \le M'\bigl(E\|\xi\|^2\bigr)^{1/2} + M'L\displaystyle\int_0^t\bigl(1 + (E\|X(s)\|^2)^{1/2}\bigr)ds + \left(\displaystyle\int_0^t\ell(t - s)^2\bigl(1 + (E\|X(s)\|^2)^{1/2}\bigr)^2ds\right)^{1/2}" /> が得られる。<InlineMath math="m(t) = \bigl(E\|X(t)\|^2\bigr)^{1/2}" /> とおき、両辺を 2 乗して、コーシー＝シュワルツの不等式を使うと、<InlineMath math="\displaystyle m(t)^2 \le C_1(1 + E\|\xi\|^2) + C_2\displaystyle\int_0^t(1 + \ell(t - s)^2)\,m(s)^2\,ds" /> の形になる。Theorem 4.2-1 で <InlineMath math="m" /> が有界であることはわかっているので、<InlineMath math="\ell^2" /> が可積分であることを使ったグロンウォールの不等式の一般形から、結論が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ここで、Proposition 4.2-1 の仮定と結論の関係について、注意を述べておきます。</p>

            <ContentBox type="remark" title="解の存在時間と大域性">
                <p>リプシッツ条件が、全空間で成り立つときは、Theorem 4.2-1 のとおり、任意の <InlineMath math="T" /> で解が存在します。係数が、リプシッツ条件を局所的にしか満たさないときは、解が有限時間で爆発する可能性があり、この場合は、局所解と、爆発時刻を考える必要があります。これは、§4.5 で扱います。</p>
                <p>次の節では、この解が、空間と時間について、どの程度の正則性をもつかを、コルモゴロフの連続性定理を使って調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">「解の存在時間と大域性」での補足も踏まえて、この節の要点を次にまとめます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リプシッツ条件は、<InlineMath math="F" /> の通常のリプシッツ性と、<InlineMath math="S(t)B(\cdot)" /> の <InlineMath math="L_2^0" /> ノルムの評価（<InlineMath math="\ell \in L^2(0, T)" />）で与える。</li>
                    <li>Theorem 4.2-1: リプシッツ条件のもとで、マイルド解は一意に存在する。証明は、重みつきノルム <InlineMath math="\displaystyle \sup_te^{-\lambda t}(E\|X(t)\|^2)^{1/2}" /> での縮小写像の原理による。</li>
                    <li>熱方程式 <InlineMath math="dX = (AX + \sin X)\,dt + \langle X, e_1 \rangle\,dW" /> では、縮小の係数は <InlineMath math="\lambda = 5" /> で <InlineMath math="0.749" /> となり、<InlineMath math="1" /> 未満である。</li>
                    <li>解の二乗モーメントは、<InlineMath math="\displaystyle \sup_tE\|X(t)\|^2 \le C(1 + E\|\xi\|^2)" /> と評価できる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
