import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function WeakWhitneyEmbeddingTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">多様体は、座標近傍を貼り合わせて作る抽象的な対象です。一方、曲線や曲面は、もともとユークリッド空間の中の図形として考えられてきました。ホイットニーの埋め込み定理は、この2つの見方が、本質的に同じであることを保証します。本節では、<InlineMath math="n" /> 次元の多様体が <InlineMath math="\mathbb{R}^{2n+1}" /> に埋め込めることを、サードの定理（Theorem 1.2-1）を使って証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッド空間への埋め込みの存在</h2>

            <p className="leading-relaxed">最初に、次元を気にしなければ、コンパクトな多様体は、いずれかのユークリッド空間に埋め込めることを示します。座標関数を、切断関数でコンパクトな台に制限して、全体に貼り合わせるのが要点です。</p>

            <ContentBox type="lemma" title="Lemma 2.1-1 (ユークリッド空間への埋め込み)">
                <p>コンパクトな滑らかな多様体 <InlineMath math="M" />（境界なし、<InlineMath math="n" /> 次元）は、ある <InlineMath math="\mathbb{R}^N" /> に埋め込める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>各 <InlineMath math="x \in M" /> について、<InlineMath math="x" /> のまわりのチャート <InlineMath math="(U_x, \varphi_x)" /> と、切断関数 <InlineMath math="b_x : M \to [0, 1]" /> で、台が <InlineMath math="U_x" /> に含まれるコンパクト集合で、<InlineMath math="x" /> の開近傍 <InlineMath math="O_x" /> 上で <InlineMath math="b_x = 1" /> となるものをとる（4-6 多様体論 の Corollary 1.5-1）。<InlineMath math="M" /> はコンパクトなので、有限個の <InlineMath math="O_{x_1}, \ldots, O_{x_k}" /> で覆われる。<InlineMath math="U_i = U_{x_i}" />、<InlineMath math="\varphi_i = \varphi_{x_i}" />、<InlineMath math="\rho_i = b_{x_i}" /> とおく。</p>
                <p><InlineMath math="\rho_i \varphi_i : U_i \to \mathbb{R}^n" /> を、<InlineMath math="U_i" /> の外では <InlineMath math="0" /> として <InlineMath math="M" /> 全体に拡張する。<InlineMath math="\rho_i" /> の台がコンパクトなので、この拡張は滑らかである。次の写像を定める。</p>
                <BlockMath math="\Phi = (\rho_1 \varphi_1, \ldots, \rho_k \varphi_k, \rho_1, \ldots, \rho_k) : M \to \mathbb{R}^{(n+1)k}" />
                <p><InlineMath math="\Phi" /> が単射であることを示す。<InlineMath math="\Phi(x) = \Phi(y)" /> とする。<InlineMath math="x \in O_{x_i}" /> となる <InlineMath math="i" /> をとると、<InlineMath math="\rho_i(x) = 1" /> で、<InlineMath math="\Phi" /> の成分 <InlineMath math="\rho_i" /> より <InlineMath math="\rho_i(y) = 1" /> である。したがって、<InlineMath math="x, y \in U_i" /> で、成分 <InlineMath math="\rho_i \varphi_i" /> より <InlineMath math="\varphi_i(x) = \varphi_i(y)" /> となる。<InlineMath math="\varphi_i" /> は単射なので <InlineMath math="x = y" /> である。</p>
                <p><InlineMath math="\Phi" /> がはめ込みであることを示す。<InlineMath math="x \in O_{x_i}" /> について、<InlineMath math="x" /> の近傍で <InlineMath math="\rho_i = 1" /> なので、そこで <InlineMath math="\rho_i \varphi_i = \varphi_i" /> であり、<InlineMath math="d(\rho_i\varphi_i)_x = d(\varphi_i)_x" /> は単射である。したがって <InlineMath math="d\Phi_x" /> も単射である。コンパクトな多様体からの単射なはめ込みは埋め込みである（4-6 多様体論 の Proposition 3.3-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な例を見ておきます。</p>

            <ContentBox type="example" title="Example 2.1-1 (トーラスの埋め込み)">
                <p>トーラス <InlineMath math="T^2 = S^1 \times S^1" /> を、<InlineMath math="\mathbb{C}^2 = \mathbb{R}^4" /> の部分集合として、写像 <InlineMath math="(e^{i\theta}, e^{i\phi}) \mapsto (e^{i\theta}, e^{i\phi})" /> で埋め込める。これは包含写像で、単射であり、各成分の微分 <InlineMath math="(ie^{i\theta}\,d\theta,\ ie^{i\phi}\,d\phi)" /> が <InlineMath math="T_{(\theta, \phi)}T^2" /> 上で単射なので、はめ込みである。コンパクトなので埋め込みである。Lemma 2.1-1 の構成を適用すると、一般にはもっと高次元の空間に埋め込まれるが、この例のように、次元の低い埋め込みが存在することも多い。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影による次元の低下</h2>

            <p className="leading-relaxed">次に、<InlineMath math="\mathbb{R}^N" /> に埋め込まれた多様体 <InlineMath math="M" /> を、ある方向 <InlineMath math="v" /> に沿って、超平面 <InlineMath math="v^\perp \cong \mathbb{R}^{N-1}" /> へ射影することを考えます。射影が、埋め込みを保つための条件は、<InlineMath math="v" /> が、<InlineMath math="M" /> の割線の方向でも、接線の方向でもないことです。そのような方向が存在することを、サードの定理（の系である Lemma 1.2-3）で示します。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (割線写像と接線写像)">
                <p><InlineMath math="M \subset \mathbb{R}^N" /> を <InlineMath math="n" /> 次元の部分多様体とし、<InlineMath math="\Delta = \{(x, x)\} \subset M \times M" /> を対角線とする。次の滑らかな写像を、それぞれ<b>割線写像（secant map）</b>、<b>接線写像（tangent map）</b>という。</p>
                <BlockMath math="\begin{aligned} h : (M \times M) \setminus \Delta &\to S^{N-1}, \quad h(x, y) = \frac{x - y}{|x - y|}, \\ g : TM \setminus \{0\} &\to S^{N-1}, \quad g(x, w) = \frac{w}{|w|} \end{aligned}" />
                <p>ここで <InlineMath math="TM = \{(x, w) \in M \times \mathbb{R}^N : w \in T_xM\}" /> は接束で、<InlineMath math="\{0\}" /> は零切断を表す。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-2 (円周の割線写像と接線写像)">
                <p>円周 <InlineMath math="M = S^1 \subset \mathbb{R}^2" /> では、<InlineMath math="N = 2" /> で、<InlineMath math="h, g" /> の像を調べる。接線写像の像は、点 <InlineMath math="(\cos\theta, \sin\theta)" /> での接ベクトル <InlineMath math="(-\sin\theta, \cos\theta)" /> の方向すべてで、<InlineMath math="S^1" /> 全体である。割線写像の像も、方向 <InlineMath math="u" /> に平行な弦（<InlineMath math="u" /> に垂直な直径に関して対称な2点を結ぶ弦）が存在するので、<InlineMath math="S^1" /> 全体である。したがって、この場合、射影できる方向 <InlineMath math="v" /> は存在しない。実際、<InlineMath math="S^1" /> は <InlineMath math="\mathbb{R}^1" /> に埋め込めない（<InlineMath math="N = 2 = 2n" /> で、<InlineMath math="N > 2n + 1" /> の条件を満たさない）。</p>
            </ContentBox>

            <p className="leading-relaxed">条件 <InlineMath math="N > 2n + 1" /> の下では、割線写像と接線写像の像は、それぞれ次元の不足により、測度ゼロになります。</p>

            <ContentBox type="lemma" title="Lemma 2.1-2 (射影による次元の低下)">
                <p><InlineMath math="M \subset \mathbb{R}^N" /> をコンパクトな <InlineMath math="n" /> 次元の部分多様体とし、<InlineMath math="N > 2n + 1" /> とする。このとき、単位ベクトル <InlineMath math="v \in S^{N-1}" /> で、直交射影 <InlineMath math="\pi_v : \mathbb{R}^N \to v^\perp \cong \mathbb{R}^{N-1}" />、<InlineMath math="\pi_v(x) = x - \langle x, v \rangle v" /> の <InlineMath math="M" /> への制限が、埋め込みになるものが存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(M \times M) \setminus \Delta" /> は、<InlineMath math="2n" /> 次元の多様体で、<InlineMath math="TM \setminus \{0\}" /> も <InlineMath math="2n" /> 次元の多様体（4-6 多様体論 の Theorem 4.2-1）である。<InlineMath math="N > 2n + 1" /> より <InlineMath math="N - 1 > 2n" /> なので、Lemma 1.2-3 より、<InlineMath math="h" /> と <InlineMath math="g" /> の像は、<InlineMath math="S^{N-1}" /> で測度ゼロである。したがって、これらの像の和集合は <InlineMath math="S^{N-1}" /> 全体を覆わない（Lemma 1.2-1 (3) と、チャートによる移行）。<InlineMath math="v \in S^{N-1}" /> を、<InlineMath math="h" /> の像にも <InlineMath math="g" /> の像にも含まれないものとして選ぶ。</p>
                <p>単射性：<InlineMath math="x \ne y" /> で <InlineMath math="\pi_v(x) = \pi_v(y)" /> とすると、<InlineMath math="x - y = \langle x - y, v \rangle v" /> で、<InlineMath math="v = \pm h(x, y)" /> となる。<InlineMath math="h(y, x) = -h(x, y)" /> なので、どちらの符号でも <InlineMath math="v" /> は <InlineMath math="h" /> の像に含まれ、仮定に反する。</p>
                <p>はめ込み：<InlineMath math="\pi_v" /> は線形で、<InlineMath math="d(\pi_v|_M)_x = \pi_v|_{T_xM}" /> である。この核は、<InlineMath math="T_xM \cap \mathbb{R} v" /> である。<InlineMath math="d(\pi_v|_M)_x" /> が単射でないとすると、<InlineMath math="v \in T_xM" /> となり、<InlineMath math="v = g(x, v)" /> は <InlineMath math="g" /> の像に含まれ、仮定に反する。</p>
                <p><InlineMath math="\pi_v|_M" /> は、コンパクトな多様体からの単射なはめ込みなので、埋め込みである（4-6 多様体論 の Proposition 3.3-1）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を繰り返し用いて、埋め込み先の次元を <InlineMath math="2n + 1" /> まで下げることができます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (弱ホイットニー埋め込み定理)">
                <p>コンパクトな <InlineMath math="n" /> 次元の滑らかな多様体（境界なし）は、<InlineMath math="\mathbb{R}^{2n+1}" /> に埋め込める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 2.1-1 より、<InlineMath math="M" /> はある <InlineMath math="\mathbb{R}^N" /> に埋め込める。<InlineMath math="N > 2n + 1" /> ならば、Lemma 2.1-2 より、<InlineMath math="M" /> の像を、<InlineMath math="\mathbb{R}^{N-1}" /> に埋め込める（埋め込みの合成は埋め込みである）。この操作を、<InlineMath math="N" /> が <InlineMath math="2n + 1" /> になるまで繰り返す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">はめ込みについては、割線写像を考える必要がなく、接線写像だけで、次元が1つ低い条件が得られます。</p>

            <ContentBox type="corollary" title={<span>Corollary 2.1-1 (<InlineMath math="\mathbb{R}^{2n}" /> へのはめ込み)</span>}>
                <p>コンパクトな <InlineMath math="n" /> 次元の滑らかな多様体（境界なし）は、<InlineMath math="\mathbb{R}^{2n}" /> にはめ込める。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.1-1 より、<InlineMath math="M \subset \mathbb{R}^{N}" />（<InlineMath math="N = 2n + 1" /> としてよい）と考える。<InlineMath math="UM = \{(x, w) \in TM : |w| = 1\}" /> は、<InlineMath math="TM \setminus \{0\}" /> 上の関数 <InlineMath math="|w|^2" /> の正則値 <InlineMath math="1" /> の逆像で（ファイバー方向に <InlineMath math="w" /> 自身で微分して <InlineMath math="2|w|^2 \ne 0" /> となる）、<InlineMath math="2n - 1" /> 次元の多様体である。接線写像 <InlineMath math="g" /> は、<InlineMath math="UM" /> に制限しても同じ像をもつので、<InlineMath math="g(TM \setminus \{0\}) = g(UM)" /> である。<InlineMath math="\dim UM = 2n - 1 < N - 1 = 2n" /> なので、Lemma 1.2-3 より、これは測度ゼロである。したがって、<InlineMath math="g" /> の像に含まれない <InlineMath math="v" /> がとれて、<InlineMath math="\pi_v|_M" /> は <InlineMath math="\mathbb{R}^{2n}" /> へのはめ込みである（Lemma 2.1-2 の証明のはめ込みの部分）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体的な多様体について、定理が与える次元を確かめておきます。</p>

            <ContentBox type="example" title="Example 2.1-3 (次元の評価)">
                <p>(1) 円周 <InlineMath math="S^1" />（<InlineMath math="n = 1" />）は、Theorem 2.1-1 より <InlineMath math="\mathbb{R}^3" /> に埋め込め、Corollary 2.1-1 より <InlineMath math="\mathbb{R}^2" /> にはめ込める。実際には <InlineMath math="\mathbb{R}^2" /> に埋め込める。</p>
                <p>(2) 実射影平面 <InlineMath math="\mathbb{R}P^2" />（<InlineMath math="n = 2" />）は、Theorem 2.1-1 より <InlineMath math="\mathbb{R}^5" /> に埋め込め、Corollary 2.1-1 より <InlineMath math="\mathbb{R}^4" /> にはめ込める。実際には、<InlineMath math="\mathbb{R}^4" /> に埋め込める（§2.2）。一方、<InlineMath math="\mathbb{R}^3" /> には埋め込めない（§7.1）。</p>
            </ContentBox>

            <p className="leading-relaxed">ここで、定理の適用範囲と限界について注意しておきます。</p>

            <ContentBox type="remark" title="コンパクトでない場合と定理の限界">
                <p>Theorem 2.1-1 は、コンパクトでない多様体にも拡張されます。その場合、<InlineMath math="\mathbb{R}^{2n+1}" /> への<b>閉集合としての埋め込み</b>（固有な埋め込み）が得られます。証明では、多様体の開被覆を、各々が座標球の非交和であるような <InlineMath math="n + 1" /> 個の族で細分できるという、被覆次元の性質と、固有関数を使います（§2.2 で再び触れます）。また、次元 <InlineMath math="2n + 1" /> は、一般には最良ではありません。次節の強ホイットニー定理は、<InlineMath math="2n" /> までの改善を与えます。さらに、多様体によっては、もっと低い次元に埋め込めることが知られており、最良の次元を求める問題は、現在でも活発に研究されています。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクトな多様体は、座標関数を切断関数で貼り合わせた写像によって、ある <InlineMath math="\mathbb{R}^N" /> に埋め込める。</li>
                    <li>方向 <InlineMath math="v" /> への射影が埋め込みを保つための条件は、<InlineMath math="v" /> が割線写像と接線写像の像に含まれないことである。<InlineMath math="N > 2n + 1" /> のとき、これらの像は測度ゼロなので、そのような <InlineMath math="v" /> が存在する。</li>
                    <li>弱ホイットニー埋め込み定理：コンパクトな <InlineMath math="n" /> 次元多様体は <InlineMath math="\mathbb{R}^{2n+1}" /> に埋め込める。また <InlineMath math="\mathbb{R}^{2n}" /> にはめ込める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
