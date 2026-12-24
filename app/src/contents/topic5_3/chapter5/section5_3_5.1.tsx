import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { FigPLap } from '../figures/Figures';

export default function MonotoneOperators() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 3 章と第 4 章では、方程式を汎関数の臨界点として捉えて、解を見つけました。しかし、すべての方程式が汎関数の臨界点の形をしているわけではありません。たとえば、<InlineMath math="-\Delta u + g(u, \nabla u) = f" /> のように、勾配を含む非線形項があると、対応する汎関数がありません。この章では、汎関数に頼らずに、方程式 <InlineMath math="Au = f" /> を、作用素 <InlineMath math="A" /> の<b>単調性</b>だけから解く方法を扱います。</p>

            <p className="leading-relaxed">単調性は、1 変数関数の「単調増加」の、バナッハ空間への一般化です。単調増加関数 <InlineMath math="\varphi: \mathbb{R} \to \mathbb{R}" /> は、<InlineMath math="(\varphi(a) - \varphi(b))(a - b) \ge 0" /> を満たし、無限遠で <InlineMath math="\pm\infty" /> に発散すれば、全射になります。この節では、同じことを、バナッハ空間から双対空間への作用素に対して証明します。5-2 偏微分方程式 の Theorem 6.1-1 では証明を概略にとどめた、ミンティ＝ブラウダーの定理の完全な証明が目標です。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単調作用素</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (単調・強圧・劣連続)">
                <p><InlineMath math="X" /> を実バナッハ空間、<InlineMath math="X^*" /> をその双対空間、<InlineMath math="\langle\cdot, \cdot\rangle" /> を双対対とし、<InlineMath math="A: X \to X^*" /> を写像とする。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての <InlineMath math="u, v \in X" /> について <InlineMath math="\langle Au - Av, u - v\rangle \ge 0" /> のとき、<InlineMath math="A" /> は<b>単調</b>である。等号が <InlineMath math="u = v" /> のときに限るとき、<b>狭義単調</b>という。</li>
                    <li><InlineMath math="\|u\| \to \infty" /> のとき <InlineMath math="\langle Au, u\rangle/\|u\| \to \infty" /> のとき、<InlineMath math="A" /> は<b>強圧的</b>（きょうあつてき）である。</li>
                    <li><InlineMath math="u_k \to u" />（ノルムの意味）ならば <InlineMath math="Au_k" /> が <InlineMath math="Au" /> に弱 <InlineMath math="*" /> 収束するとき、<InlineMath math="A" /> は<b>劣連続</b>（demicontinuous）である。</li>
                    <li>有界集合を有界集合に写すとき、<InlineMath math="A" /> は<b>有界</b>である。</li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.1-1 (1 次元の <InlineMath math="p" />-ラプラシアン)</span>}>
                <p><InlineMath math="1 < p < \infty" />、<InlineMath math="X = W_0^{1, p}(0, 1)" />（ノルム <InlineMath math="\|u\| = \|u'\|_{L^p}" />）とし、<InlineMath math="A: X \to X^*" /> を、<InlineMath math="\displaystyle \langle Au, v\rangle = \int_0^1|u'|^{p-2}u'v'\,dx" /> で定める。<InlineMath math="X" /> は可分で反射的なバナッハ空間である（5-2 偏微分方程式 の Theorem 1.2-2）。<InlineMath math="t \mapsto |t|^{p-2}t" /> が狭義単調増加なので、<InlineMath math="\langle Au - Av, u - v\rangle = \int(|u'|^{p-2}u' - |v'|^{p-2}v')(u' - v')\,dx \ge 0" /> で、等号は <InlineMath math="u' = v'" />（すなわち <InlineMath math="u = v" />）のときに限る。<InlineMath math="A" /> は狭義単調である。</p>
                <p>ヘルダーの不等式から、<InlineMath math="|\langle Au, v\rangle| \le \|u\|^{p-1}\|v\|" /> なので、<InlineMath math="\|Au\|_{X^*} \le \|u\|^{p-1}" /> で、<InlineMath math="A" /> は有界である。<InlineMath math="u_k \to u" />（<InlineMath math="X" /> で）ならば、<InlineMath math="|u_k'|^{p-2}u_k' \to |u'|^{p-2}u'" />（<InlineMath math="L^{p'}" /> で、<InlineMath math="p' = p/(p-1)" />）なので、<InlineMath math="A" /> は連続である。<InlineMath math="\langle Au, u\rangle = \|u\|^p" /> なので、<InlineMath math="\langle Au, u\rangle/\|u\| = \|u\|^{p-1} \to \infty" /> で、強圧的である。<InlineMath math="p = 2" /> のとき、<InlineMath math="A = -d^2/dx^2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">単調性から、次の補題が得られます。これは<b>ミンティの技巧</b>とよばれ、弱収束する列の極限で、非線形作用素の値を同定するために使います。</p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (ミンティの技巧)">
                <p><InlineMath math="A: X \to X^*" /> が単調で劣連続であるとする。<InlineMath math="u \in X" />、<InlineMath math="f \in X^*" /> について、すべての <InlineMath math="v \in X" /> で</p>
                <BlockMath math="\langle Av - f, v - u\rangle \ge 0" />
                <p>が成り立つならば、<InlineMath math="Au = f" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \in X" /> と <InlineMath math="t > 0" /> について、<InlineMath math="v = u - tw" /> を代入すると、<InlineMath math="\langle A(u - tw) - f, -tw\rangle \ge 0" />、すなわち <InlineMath math="\langle A(u - tw) - f, w\rangle \le 0" /> である。<InlineMath math="t \to 0^+" /> とすると、<InlineMath math="u - tw \to u" /> なので、<InlineMath math="A" /> の劣連続性から <InlineMath math="A(u - tw) \rightharpoonup Au" />（弱 <InlineMath math="*" /> 収束）で、<InlineMath math="\langle Au - f, w\rangle \le 0" /> である。<InlineMath math="w" /> を <InlineMath math="-w" /> に置き換えると <InlineMath math="\ge 0" /> なので、<InlineMath math="\langle Au - f, w\rangle = 0" />、すべての <InlineMath math="w" /> で <InlineMath math="Au = f" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ミンティ＝ブラウダーの定理</h2>

            <ContentBox type="theorem" title="Theorem 5.1-1 (ミンティ＝ブラウダーの定理)">
                <p><InlineMath math="X" /> を可分で反射的な実バナッハ空間とし、<InlineMath math="A: X \to X^*" /> が有界、劣連続、単調で強圧的であるとする。このとき、任意の <InlineMath math="f \in X^*" /> について、<InlineMath math="Au = f" /> を満たす <InlineMath math="u \in X" /> が存在する。<InlineMath math="A" /> が狭義単調なら、解は一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><b>(1) ガレルキン近似。</b><InlineMath math="X" /> は可分なので、線形独立で、張る空間が稠密な列 <InlineMath math="\{e_j\}" /> がある。<InlineMath math="X_n = \operatorname{span}\{e_1, \ldots, e_n\}" /> とおく。<InlineMath math="u = \sum c_je_j \in X_n" /> に、<InlineMath math="c = (c_1, \ldots, c_n) \in \mathbb{R}^n" /> を対応させ、<InlineMath math="G(c) = \bigl(\langle Au - f, e_j\rangle\bigr)_{j=1}^n" /> とおく。<InlineMath math="A" /> が劣連続なので、<InlineMath math="G" /> は連続である。<InlineMath math="\langle G(c), c\rangle = \langle Au - f, u\rangle" /> である。<InlineMath math="X_n" /> 上で、<InlineMath math="\|u\| \ge m_n|c|" />（<InlineMath math="m_n > 0" />）なので、<InlineMath math="|c| = \rho \to \infty" /> のとき <InlineMath math="\|u\| \to \infty" /> で、強圧性から、十分大きな <InlineMath math="\rho" /> で <InlineMath math="\langle Au, u\rangle \ge (\|f\| + 1)\|u\|" />、すなわち <InlineMath math="\langle G(c), c\rangle \ge \|u\| > 0" /> となる。Corollary 1.1-2（外向きのベクトル場の零点）により、<InlineMath math="G(c) = 0" /> となる <InlineMath math="|c| \le \rho" /> の点がある。これを <InlineMath math="u_n \in X_n" /> とすると、</p>
                <BlockMath math="\langle Au_n, v\rangle = \langle f, v\rangle \qquad (v \in X_n)" />
                <p>である。<InlineMath math="v = u_n" /> とすると、<InlineMath math="\langle Au_n, u_n\rangle/\|u_n\| = \langle f, u_n\rangle/\|u_n\| \le \|f\|" /> で、強圧性から、<InlineMath math="\|u_n\| \le R_0" />（<InlineMath math="n" /> によらない）である。</p>
                <p><b>(2) 弱収束する部分列。</b><InlineMath math="A" /> が有界なので、<InlineMath math="\|Au_n\| \le M" /> である。<InlineMath math="X" />、<InlineMath math="X^*" /> は反射的なので（4-1 関数解析 の Theorem 5.4-4）、部分列で <InlineMath math="u_n \rightharpoonup u" />（<InlineMath math="X" /> で）、<InlineMath math="Au_n \rightharpoonup g" />（<InlineMath math="X^*" /> で）となる。各 <InlineMath math="m" /> と <InlineMath math="v \in X_m" /> について、<InlineMath math="n \ge m" /> で <InlineMath math="\langle Au_n, v\rangle = \langle f, v\rangle" /> なので、<InlineMath math="\langle g, v\rangle = \langle f, v\rangle" /> である。<InlineMath math="\bigcup X_m" /> は稠密なので、<InlineMath math="g = f" /> である。</p>
                <p><b>(3) <InlineMath math="Au = f" /> の同定。</b><InlineMath math="\langle Au_n, u_n\rangle = \langle f, u_n\rangle \to \langle f, u\rangle" /> である。任意の <InlineMath math="v \in X" /> について、単調性から <InlineMath math="\langle Av - Au_n, v - u_n\rangle \ge 0" />、すなわち</p>
                <BlockMath math="\langle Av, v - u_n\rangle - \langle Au_n, v\rangle + \langle Au_n, u_n\rangle \ge 0" />
                <p>で、<InlineMath math="n \to \infty" /> とすると、<InlineMath math="\langle Av, v - u\rangle - \langle f, v\rangle + \langle f, u\rangle \ge 0" />、すなわち <InlineMath math="\langle Av - f, v - u\rangle \ge 0" /> である。Lemma 5.1-1 により <InlineMath math="Au = f" /> である。</p>
                <p><b>(4) 一意性。</b><InlineMath math="A" /> が狭義単調で <InlineMath math="Au = Av = f" /> なら、<InlineMath math="\langle Au - Av, u - v\rangle = 0" /> から <InlineMath math="u = v" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理を、前の例の <InlineMath math="p" />-ラプラシアンの境界値問題に適用して、解を具体的に求めます。</p>

            <ContentBox type="example" title={<span>Example 5.1-2 (<InlineMath math="p" />-ラプラシアンの境界値問題)</span>}>
                <p>Example 5.1-1 の <InlineMath math="A" /> と、<InlineMath math="f \in X^*" />（たとえば <InlineMath math="\displaystyle \langle f, v\rangle = \int_0^1v\,dx" />）について、Theorem 5.1-1 により、<InlineMath math="-(|u'|^{p-2}u')' = 1" />、<InlineMath math="u(0) = u(1) = 0" /> は、ただ 1 つの解 <InlineMath math="u \in W_0^{1, p}(0, 1)" /> をもつ。解を求めると、<InlineMath math="|u'|^{p-2}u' = -(x - \tfrac12)" /> から <InlineMath math="u' = -\operatorname{sgn}(x - \tfrac12)|x - \tfrac12|^{1/(p-1)}" /> で、<InlineMath math="p' = p/(p-1)" /> として、</p>
                <BlockMath math="u(x) = \frac{p-1}{p}\Bigl(2^{-p'} - \bigl|x - \tfrac12\bigr|^{p'}\Bigr)" />
                <p>である。最大値は <InlineMath math="u(\tfrac12) = \tfrac{p-1}p2^{-p'}" /> で、<InlineMath math="p = 2" /> で <InlineMath math="0.125" />（<InlineMath math="u = x(1 - x)/2" />）、<InlineMath math="p = 3" /> で <InlineMath math="\tfrac23\cdot2^{-3/2} = 0.2357" />、<InlineMath math="p = 4" /> で <InlineMath math="0.2976" />、<InlineMath math="p = 1.5" /> で <InlineMath math="0.0417" /> である。<InlineMath math="p" /> が大きいほど、解は大きくなる。</p>
            </ContentBox>

            <Figure label="Figure 5.1-1" caption={<><InlineMath math="-(|u'|^{p-2}u')' = 1" />、<InlineMath math="u(0) = u(1) = 0" /> の解（Example 5.1-2。<InlineMath math="p = 1.5,\ 2,\ 3,\ 4" /> で <InlineMath math="u(\tfrac12) = 0.0417,\ 0.125,\ 0.2357,\ 0.2976" />。<InlineMath math="p" /> が大きいほど解は大きい）</>}>
                <FigPLap />
            </Figure>

            <p className="leading-relaxed">一般の単調な非線形項をもつ 1 次元の方程式に対して、条件を具体的に書き下します。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (1 次元の準線形方程式)">
                <p><InlineMath math="1 < p < \infty" /> とし、<InlineMath math="\varphi: \mathbb{R} \to \mathbb{R}" /> を連続な狭義単調増加関数で、ある <InlineMath math="C, c > 0" />、<InlineMath math="C_0 \ge 0" /> について、すべての <InlineMath math="t" /> で次を満たすものとする。</p>
                <BlockMath math="|\varphi(t)| \le C(1 + |t|^{p-1}), \qquad \varphi(t)t \ge c|t|^p - C_0" />
                <p>このとき、任意の <InlineMath math="f \in (W_0^{1, p}(0, 1))^*" /> について、<InlineMath math="\displaystyle \langle Au, v\rangle = \int_0^1\varphi(u')v'\,dx" /> で定まる作用素 <InlineMath math="A" /> について、<InlineMath math="Au = f" /> は、ただ 1 つの解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Example 5.1-1 と同じ空間 <InlineMath math="X = W_0^{1, p}(0, 1)" /> を使う。<InlineMath math="|\varphi(t)| \le C(1 + |t|^{p-1})" /> から、<InlineMath math="\varphi(u') \in L^{p'}" /> で <InlineMath math="\|\varphi(u')\|_{p'} \le C'(1 + \|u\|^{p-1})" /> なので、<InlineMath math="A" /> は有界である。<InlineMath math="u_k \to u" /> なら <InlineMath math="u_k' \to u'" />（<InlineMath math="L^p" /> で）で、部分列は殆ど至る所で収束し、増大度の評価と優収束定理により <InlineMath math="\varphi(u_k') \to \varphi(u')" />（<InlineMath math="L^{p'}" /> で）、したがって <InlineMath math="A" /> は連続（特に劣連続）である。<InlineMath math="\varphi" /> が狭義単調増加なので、<InlineMath math="A" /> は狭義単調である。強圧性は、<InlineMath math="\langle Au, u\rangle = \int\varphi(u')u' \ge c\|u\|^p - C_0" /> から、<InlineMath math="\langle Au, u\rangle/\|u\| \ge c\|u\|^{p-1} - C_0/\|u\| \to \infty" /> である。Theorem 5.1-1 により、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単調性に加えて、リプシッツ連続性と強単調性があれば、解を反復で求められます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">強単調な作用素の反復解法</h2>

            <ContentBox type="theorem" title="Theorem 5.1-3 (強単調な作用素の反復解法)">
                <p><InlineMath math="H" /> を実ヒルベルト空間とし、<InlineMath math="A: H \to H" /> が、ある <InlineMath math="m, L > 0" /> について、すべての <InlineMath math="u, v \in H" /> で次を満たすとする。</p>
                <BlockMath math="\langle Au - Av, u - v\rangle \ge m\|u - v\|^2, \qquad \|Au - Av\| \le L\|u - v\|" />
                <p>このとき、任意の <InlineMath math="f \in H" /> について、<InlineMath math="Au = f" /> はただ 1 つの解 <InlineMath math="u^*" /> をもつ。さらに、<InlineMath math="0 < t < 2m/L^2" /> のとき、<InlineMath math="u_0 \in H" /> から <InlineMath math="u_{k+1} = u_k - t(Au_k - f)" /> で定めた列は、<InlineMath math="u^*" /> に収束し、<InlineMath math="q = \sqrt{1 - 2tm + t^2L^2} < 1" /> として、<InlineMath math="\|u_k - u^*\| \le q^k\|u_0 - u^*\|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T(u) = u - t(Au - f)" /> とおく。<InlineMath math="\|Tu - Tv\|^2 = \|u - v\|^2 - 2t\langle Au - Av, u - v\rangle + t^2\|Au - Av\|^2 \le (1 - 2tm + t^2L^2)\|u - v\|^2" /> である。<InlineMath math="0 < t < 2m/L^2" /> で <InlineMath math="q < 1" /> なので、<InlineMath math="T" /> は縮小写像である。バナッハの不動点定理（4-1 関数解析 の Theorem 2.5-1）により、<InlineMath math="T" /> はただ 1 つの不動点 <InlineMath math="u^*" /> をもち、<InlineMath math="Tu^* = u^*" /> は <InlineMath math="Au^* = f" /> と同値である。反復の評価は、<InlineMath math="\|u_{k+1} - u^*\| = \|Tu_k - Tu^*\| \le q\|u_k - u^*\|" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">反復の様子を、1 次元の例で確かめます。</p>

            <ContentBox type="example" title="Example 5.1-3 (反復解法の数値例)">
                <p><InlineMath math="H = \mathbb{R}" />、<InlineMath math="A(x) = x + \tfrac12\sin x" /> とする。<InlineMath math="A'(x) = 1 + \tfrac12\cos x \in [\tfrac12, \tfrac32]" /> なので、<InlineMath math="m = \tfrac12" />、<InlineMath math="L = \tfrac32" /> である。<InlineMath math="f = 1" /> のとき、<InlineMath math="A(x) = 1" /> の解は、<InlineMath math="x^* = 0.68404" /> である。<InlineMath math="t = m/L^2 = 2/9 \approx 0.2222" /> とすると、<InlineMath math="q = \sqrt{1 - m^2/L^2} = \sqrt{8}/3 \approx 0.9428" /> である。</p>
                <p><InlineMath math="u_0 = 0" /> から反復すると、<InlineMath math="u_1 = 0.2222" />、<InlineMath math="u_2 = 0.3706" />、<InlineMath math="u_3 = 0.4702" />、<InlineMath math="u_4 = 0.5376" />、<InlineMath math="u_5 = 0.5835" />、<InlineMath math="u_6 = 0.6148" />、<InlineMath math="u_7 = 0.6363" />、<InlineMath math="u_8 = 0.6511" /> で、誤差は <InlineMath math="0.4618" /> から <InlineMath math="0.0329" /> に減る。理論上の上界 <InlineMath math="q^8\|u_0 - x^*\| = 0.288" /> より、実際の収束のほうが速い。</p>
            </ContentBox>

            <p className="leading-relaxed">この例から、単調作用素の方法の適用範囲を整理します。</p>

            <ContentBox type="remark" title="単調作用素の適用範囲">
                <p>ミンティ＝ブラウダーの定理は、作用素が汎関数の勾配であることを仮定せず、不等式だけで全射性を与えます。対応する汎関数がない方程式（たとえば、<InlineMath math="-\Delta u + g(\nabla u) = f" /> の <InlineMath math="g" /> の単調なもの）にも、単調性さえあれば使えます。一方、勾配型でも、非凸な汎関数に対応する方程式（たとえば、<InlineMath math="-\Delta u = u^3" />）は、単調でないので、この方法では扱えず、第 3 章の変分的な方法が必要です。</p>
                <p>単調性は、定義域を空間全体から、凸集合に制限するときにも役立ちます。次の節の変分不等式は、その典型です。また、定理の仮定の「有界」は、一般には、もう少し弱い「局所有界」で置き換えられ、さらに極大単調作用素の理論に拡張されますが、ここでは扱いません。</p>
            </ContentBox>

            <p className="leading-relaxed">以上で、単調な作用素の方程式が、汎関数なしで解けることがわかりました。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>作用素 <InlineMath math="A: X \to X^*" /> が単調とは <InlineMath math="\langle Au - Av, u - v\rangle \ge 0" />、強圧的とは <InlineMath math="\langle Au, u\rangle/\|u\| \to \infty" /> である（Definition 5.1-1）。</li>
                    <li>ミンティの技巧: 弱収束の極限で、不等式 <InlineMath math="\langle Av - f, v - u\rangle \ge 0" /> から <InlineMath math="Au = f" /> を導く（Lemma 5.1-1）。</li>
                    <li>ミンティ＝ブラウダーの定理: 可分反射的な <InlineMath math="X" /> で、有界・劣連続・単調・強圧的な <InlineMath math="A" /> は全射で、証明は、ガレルキン近似（Corollary 1.1-2）、弱収束、ミンティの技巧の 3 段階（Theorem 5.1-1）。</li>
                    <li>1 次元の <InlineMath math="p" />-ラプラシアン型方程式 <InlineMath math="-(\varphi(u'))' = f" /> は、増大度の条件のもとで、ただ 1 つの解をもつ（Theorem 5.1-2）。<InlineMath math="f = 1" /> の解は具体的に書ける（Example 5.1-2）。</li>
                    <li>強単調でリプシッツ連続な作用素の方程式は、縮小写像の反復で解け、収束の速さは <InlineMath math="q = \sqrt{1 - 2tm + t^2L^2}" /> である（Theorem 5.1-3）。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
