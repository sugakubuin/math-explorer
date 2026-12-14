import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RiemannRochTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">いよいよ、<InlineMath math="\ell(D)" /> を計算する定理を述べます。リーマン＝ロッホの定理は、解析的な量（関数の空間の次元）と位相的な量（種数）を結びつけます。本節では、解析的な存在定理を2つ準備し、そこから代数的な数え上げで定理を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">除数の条件を満たす関数の個数は、単純な数え上げでは求まりません。条件が互いに独立でないことがあるからです。そのずれを正確に表すのが、正則な形式の空間です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張</h2>

            <ContentBox type="theorem" title="Theorem 9.4-1 (リーマン＝ロッホの定理)">
                <p><InlineMath math="X" /> を種数 <InlineMath math="g" /> のコンパクトリーマン面、<InlineMath math="K" /> を標準除数とする。任意の除数 <InlineMath math="D" /> に対して次が成り立つ。</p>
                <BlockMath math="\ell(D) - \ell(K - D) = \deg D + 1 - g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.4-2 と Theorem 9.4-3 を準備し、有効除数の場合を Proposition 9.4-1 で、一般の場合を Theorem 9.4-4 で示す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">左辺の <InlineMath math="\ell(K-D)" /> は、<InlineMath math="D" /> の点で零点をもつ正則形式の空間の次元で、<b>特殊性指数</b>と呼ばれます。幾何学的には、期待される次元 <InlineMath math="\deg D + 1 - g" /> からのずれを表します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2つの存在定理</h2>
            <p className="leading-relaxed">下からの評価には、実の1形式を使います。滑らかな実1形式 <InlineMath math="\alpha = a\,dx + b\,dy" /> は、<InlineMath math="b_x = a_y" /> のとき閉形式、滑らかな関数 <InlineMath math="F" /> により <InlineMath math="\alpha = dF" /> と書けるとき完全形式といいます。閉形式の空間を完全形式の空間で割った商が、1次のド・ラームコホモロジー <InlineMath math="H^1(X, \mathbb{R})" /> です。</p>

            <ContentBox type="lemma" title="Lemma 9.4-1 (1次ド・ラームコホモロジーの次元)">
                <p>種数 <InlineMath math="g" /> のコンパクトリーマン面について、次が成り立つ。</p>
                <BlockMath math="\dim_{\mathbb{R}}H^1(X, \mathbb{R}) = 2g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。閉形式を閉曲線の上で積分した値は、グリーンの定理より曲線のホモトピー類だけで決まる。<InlineMath math="\pi_1(X)" /> の可換化は <InlineMath math="\mathbb{Z}^{2g}" /> なので、生成元 <InlineMath math="\gamma_j" /> の上の積分が <InlineMath math="H^1(X, \mathbb{R})" /> から <InlineMath math="\mathbb{R}^{2g}" /> への線形写像を定める。周期がすべて <InlineMath math="0" /> なら <InlineMath math="\displaystyle F(p) = \int_{p_0}^p\alpha" /> が定まって <InlineMath math="\alpha = dF" /> となるので、単射である。全射性を示すには、標準的な閉曲線の各々と1回だけ交わる閉曲線をとり、その細い帯に台をもつ閉形式を作る。その周期が双対基底になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">第1の準備は、正則1形式が十分にたくさんあることです。上からの評価は Theorem 9.3-4 で示しました。</p>

            <ContentBox type="theorem" title="Theorem 9.4-2 (正則形式の次元)">
                <p>種数 <InlineMath math="g" /> のコンパクトリーマン面について、次が成り立つ。</p>
                <BlockMath math="\dim_{\mathbb{C}}\Omega(X) = g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>下からの評価の概略を述べる。Lemma 9.4-1 より <InlineMath math="H^1(X, \mathbb{R})" /> の次元は <InlineMath math="2g" /> である。ホッジ理論（ディリクレの原理）により、各コホモロジー類は調和1形式 <InlineMath math="\alpha" /> をただ1つ含む。局所的に <InlineMath math="\alpha = a\,dx + b\,dy" /> とし、<InlineMath math="*\alpha = -b\,dx + a\,dy" /> とおくと、<InlineMath math="\alpha + i*\alpha = (a - ib)\,dz" /> は正則1形式で、実部は <InlineMath math="\alpha" /> である。よって <InlineMath math="\omega \mapsto \mathrm{Re}\,\omega" /> は <InlineMath math="\Omega(X)" /> から <InlineMath math="2g" /> 次元の調和形式の空間への全射であり、<InlineMath math="2\dim_{\mathbb{C}}\Omega(X) \ge 2g" /> となる。Theorem 9.3-4 と合わせて等号を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第2の準備は、指定した主要部をもつ関数がいつ存在するかです。有効除数 <InlineMath math="\displaystyle D = \sum n_pp" /> に対し、各点で位数 <InlineMath math="n_p" /> 以下の主要部を指定したものの全体を <InlineMath math="V_D" /> とします。<InlineMath math="\dim V_D = \deg D" /> です。<InlineMath math="P \in V_D" /> と <InlineMath math="\omega \in \Omega(X)" /> に対し</p>
            <BlockMath math="\langle P, \omega\rangle = \sum_p\mathrm{res}_p(P_p\,\omega)" />
            <p className="leading-relaxed">と定めます。</p>

            <ContentBox type="theorem" title="Theorem 9.4-3 (主要部の可解条件)">
                <p><InlineMath math="P \in V_D" /> を主要部にもつ <InlineMath math="f \in \mathcal{M}(X)" />（他の点では正則）が存在することと、すべての <InlineMath math="\omega \in \Omega(X)" /> に対して次が成り立つことは同値である。</p>
                <BlockMath math="\langle P, \omega\rangle = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性: そのような <InlineMath math="f" /> があれば、<InlineMath math="f\omega" /> の極は <InlineMath math="D" /> の点だけで、<InlineMath math="\langle P,\omega\rangle" /> は <InlineMath math="f\omega" /> の留数の総和である。Theorem 9.3-1 より <InlineMath math="0" /> となる。</p>
                <p>十分性の概略: 各点の近くで <InlineMath math="P" /> に一致し、それ以外では滑らかな関数 <InlineMath math="F" /> を作る。ここで <InlineMath math="\overline{\partial}F = (\partial F/\partial\overline{z})\,d\overline{z}" /> であり、局所的に <InlineMath math="h\,d\overline{z}" /> と表される形式を <InlineMath math="(0,1)" /> 形式という。<InlineMath math="\alpha = \overline{\partial}F" /> は点の近くで <InlineMath math="0" /> だから、<InlineMath math="X" /> 全体の滑らかな <InlineMath math="(0,1)" /> 形式である。滑らかな <InlineMath math="h" /> で <InlineMath math="\overline{\partial}h = \alpha" /> となるものがあれば、<InlineMath math="f = F - h" /> が求める関数である。楕円型作用素の理論により、この方程式が解けるのは、すべての <InlineMath math="\omega \in \Omega(X)" /> で <InlineMath math="\displaystyle \int_X\alpha\wedge\omega = 0" /> のときである。グリーンの定理を座標円板ごとに適用すると（曲面上のストークスの定理）</p>
                <BlockMath math="\int_X\alpha\wedge\omega = -2\pi i\,\langle P,\omega\rangle" />
                <p>となるので、仮定より解ける。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この2つがあれば、残りは線形代数の計算です。</p>

            <ContentBox type="proposition" title="Proposition 9.4-1 (有効除数の場合)">
                <p><InlineMath math="D \ge 0" /> に対して次が成り立つ。</p>
                <BlockMath math="\ell(D) = \deg D + 1 - g + \ell(K - D)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f \in L(D)" /> に主要部を対応させる写像 <InlineMath math="L(D) \to V_D" /> の核は定数全体（次元 <InlineMath math="1" />）で、像は Theorem 9.4-3 より、すべての <InlineMath math="\omega \in \Omega(X)" /> で <InlineMath math="\langle P,\omega\rangle = 0" /> となる <InlineMath math="P" /> の全体 <InlineMath math="W" /> である。対応 <InlineMath math="\omega \mapsto \langle\cdot,\omega\rangle" /> は <InlineMath math="\Omega(X) \to V_D^*" /> の線形写像で、その核は、各 <InlineMath math="p" /> で <InlineMath math="\omega" /> が位数 <InlineMath math="n_p" /> 以上の零点をもつもの、つまり <InlineMath math="(\omega) \ge D" /> の全体である。Proposition 9.3-1 より核は <InlineMath math="L(K - D)" /> に同型である。Theorem 9.4-2 より <InlineMath math="\dim\Omega(X) = g" /> だから、像の次元は <InlineMath math="g - \ell(K-D)" /> で</p>
                <BlockMath math="\dim W = \deg D - (g - \ell(K-D))" />
                <p>となる。<InlineMath math="\ell(D) = 1 + \dim W" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">一般の除数への拡張は、純粋に代数的な議論です。</p>

            <ContentBox type="theorem" title="Theorem 9.4-4 (一般の除数)">
                <p>Proposition 9.4-1 の等式は、任意の除数 <InlineMath math="D" /> で成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず <InlineMath math="D = 0" /> に適用して <InlineMath math="\ell(K) = g" /> を得る。</p>
                <p>(i) <InlineMath math="\ell(D) > 0" /> のとき、<InlineMath math="D" /> はある有効除数に線形同値で、両辺は線形同値で変わらないので成り立つ。</p>
                <p>(ii) <InlineMath math="\ell(K - D) > 0" /> のとき、(i) を <InlineMath math="K - D" /> に適用すると <InlineMath math="\ell(K-D) - \ell(D) = \deg(K-D) + 1 - g" /> である。Theorem 9.3-3 より右辺は <InlineMath math="g - 1 - \deg D" /> で、求める式になる。</p>
                <p>(iii) <InlineMath math="\ell(D) = \ell(K-D) = 0" /> のとき。<InlineMath math="D = P - N" />（<InlineMath math="P, N \ge 0" />）と書くと、Theorem 9.2-1 を繰り返して <InlineMath math="\ell(D) \ge \ell(P) - \deg N \ge \deg D + 1 - g" /> である。<InlineMath math="\ell(D) = 0" /> より <InlineMath math="\deg D \le g - 1" /> である。同じ議論を <InlineMath math="K - D" /> に使うと <InlineMath math="\deg(K-D) \le g - 1" />、すなわち <InlineMath math="\deg D \ge g - 1" /> である。よって <InlineMath math="\deg D = g - 1" /> で、式の両辺は <InlineMath math="0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">定理の特別な場合は、そのまま応用で使います。</p>

            <ContentBox type="corollary" title="Corollary 9.4-1 (基本的な帰結)">
                <p>(1) 次が成り立つ。</p>
                <BlockMath math="\ell(K) = g" />
                <p>(2) <InlineMath math="\deg D > 2g - 2" /> ならば</p>
                <BlockMath math="\ell(D) = \deg D + 1 - g" />
                <p>である。</p>
                <p>(3) 常に <InlineMath math="\ell(D) \ge \deg D + 1 - g" /> である（リーマンの不等式）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="D = 0" /> とすると <InlineMath math="1 - \ell(K) = 1 - g" /> である。(2) <InlineMath math="\deg(K - D) < 0" /> なので <InlineMath math="\ell(K-D) = 0" /> である。(3) <InlineMath math="\ell(K-D) \ge 0" /> による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">球面とトーラスで定理を確かめます。</p>

            <ContentBox type="example" title="Example 9.4-1 (低い種数)">
                <p><InlineMath math="g = 0" /> では <InlineMath math="\deg D \ge -1" /> のとき <InlineMath math="\ell(D) = \deg D + 1" /> で、Example 9.2-1 と一致する。<InlineMath math="g = 1" /> では <InlineMath math="K \sim 0" /> で、<InlineMath math="\deg D > 0" /> のとき <InlineMath math="\ell(D) = \deg D" /> である。したがって <InlineMath math="\ell(p) = 1" />、<InlineMath math="\ell(2p) = 2" />、<InlineMath math="\ell(3p) = 3" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ロッホとその後">
                <p>リーマンは1857年に不等式を示し、弟子のロッホが1865年に補正項を明らかにしました。20世紀には高次元に一般化され、ヒルツェブルフの定理、グロタンディークの定理、さらにアティヤ＝シンガーの指数定理へと発展しました。指数定理は、微分作用素の解の次元の差を位相的な量で表すもので、本節の式はその原型です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\ell(D) - \ell(K-D) = \deg D + 1 - g" /> が成り立つ（Theorem 9.4-1）。</li>
                    <li>正則1形式の空間は <InlineMath math="g" /> 次元で、主要部の可解条件は正則形式との留数で表される（Theorem 9.4-2、Theorem 9.4-3）。</li>
                    <li>有効除数では、この条件の個数を数えて証明する（Proposition 9.4-1）。</li>
                    <li>次数が <InlineMath math="2g - 2" /> を超えると、次元は次数と種数だけで決まる（Corollary 9.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
