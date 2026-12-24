import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MeaningOfRenormalization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節では、方程式ごとに、発散する定数を、手で見つけて引きました。しかし、方程式が複雑になるほど、どの定数を、どの項から引けばよいかを、個別に見つけるのは困難です。ハイラーとチャンドラは、この手続きを、場の量子論の BPHZ 繰り込み（ボゴリューボフ、パラシューク、ヘップ、ツィンマーマンの名前から）にならって、一般の方程式に対して、体系的に定式化しました。</p>

            <p className="leading-relaxed">この節では、繰り込みの対象になる方程式の範囲（劣臨界性）を、正則性の勘定で定義し、BPHZ の考え方をウィック冪の例で確かめ、繰り込みの任意性が、方程式の係数の有限個の変更にあたることを見ます。主張は骨子のみで、証明は概略にとどめます。</p>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">劣臨界性</h2>

            <p className="leading-relaxed">繰り込みが有限個の定数で済むのは、方程式が、スケール変換のもとで、ノイズが弱くなる方向にあるときです。これを、次数の勘定で表します。</p>

            <p className="leading-relaxed">繰り込みで、有限個の発散する定数を引くだけで方程式が閉じるのは、方程式が劣臨界のときに限られます。劣臨界性を、正則性の勘定で定式化します。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (劣臨界)">
                <p>方程式 <InlineMath math="\partial_tu = \Delta u + F(u, \xi)" /> で、時空白色雑音 <InlineMath math="\xi" /> の次数を <InlineMath math="-(d + 2)/2" />、解 <InlineMath math="u" /> の次数を <InlineMath math="\alpha_u = 2 - (d + 2)/2 = (2 - d)/2" />（熱核の平滑化が <InlineMath math="2" />）とする。<InlineMath math="F" /> に現れる各項の次数が、<InlineMath math="\alpha_u - 2" />（方程式の左辺の次数）より真に大きいとき、この方程式は<b>劣臨界</b>（subcritical）であるという。等しいとき<b>臨界</b>（critical）という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 5.6-1 (<InlineMath math="\Phi^4" /> 方程式の劣臨界性)</span>}>
                <p><InlineMath math="\Phi^4" /> 方程式 <InlineMath math="\partial_tu = \Delta u - u^3 + \xi" /> で、項 <InlineMath math="u^3" /> の次数は <InlineMath math="3\alpha_u" /> で、条件は <InlineMath math="3\alpha_u > \alpha_u - 2" />、つまり <InlineMath math="2\alpha_u + 2 > 0" /> である。<InlineMath math="2\alpha_u + 2 = (2 - d) + 2 = 4 - d" /> なので、条件は <InlineMath math="d < 4" /> である。<InlineMath math="d = 1,\ 2,\ 3" /> のとき、<InlineMath math="4 - d = 3,\ 2,\ 1" /> で正（劣臨界）、<InlineMath math="d = 4" /> では <InlineMath math="0" />（臨界）で、BPHZ の理論は、このままでは適用できない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-2 (KPZ 方程式の劣臨界性)">
                <p>KPZ 方程式 <InlineMath math="\partial_th = \partial_x^2h + (\partial_xh)^2 + \xi" />（<InlineMath math="d = 1" />）で、<InlineMath math="\alpha_h = 1/2" />、<InlineMath math="\partial_xh" /> の次数は <InlineMath math="\alpha_h - 1 = -1/2" /> で、項 <InlineMath math="(\partial_xh)^2" /> の次数は <InlineMath math="-1" /> である。左辺の次数は <InlineMath math="\alpha_h - 2 = -3/2" /> で、<InlineMath math="-1 > -3/2" /> なので、劣臨界である（差は <InlineMath math="1/2" />）。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">BPHZ 繰り込み</h2>

            <p className="leading-relaxed">繰り込みは、各「記号」（ノイズ <InlineMath math="\Xi" /> と、熱核による積分 <InlineMath math="\mathcal{I}" /> と、積を組み合わせた式）について、モデルの値から、発散する部分を引く操作です。</p>

            <ContentBox type="definition" title="Definition 5.6-2 (BPHZ モデル)">
                <p>記号 <InlineMath math="\tau" /> の次数が負であるとする。ノイズ <InlineMath math="\xi_\epsilon" /> を平滑化したときの素朴なモデルを <InlineMath math="\Pi^\epsilon" /> とする。<b>BPHZ モデル</b> <InlineMath math="\hat{\Pi}^\epsilon" /> とは、次数が負のすべての記号 <InlineMath math="\tau" />（部分的な発散を含む）について、<InlineMath math="E\bigl[\langle\hat{\Pi}^\epsilon_x\tau, \varphi\rangle\bigr] = 0" /> となるように、<InlineMath math="\Pi^\epsilon_x\tau" /> から、低次の記号の定数倍を引いて、定めたものである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-3 (ウィック冪が BPHZ モデルである)">
                <p><InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> 方程式で、記号 <InlineMath math="\tau_2 = \mathcal{I}(\Xi)^2" />、<InlineMath math="\tau_3 = \mathcal{I}(\Xi)^3" /> の素朴なモデルは、<InlineMath math="\Pi\tau_2 = Z_\epsilon^2" />、<InlineMath math="\Pi\tau_3 = Z_\epsilon^3" /> で、期待値は <InlineMath math="E[Z^2] = c" />、<InlineMath math="E[Z^3] = 0" /> である。BPHZ のモデルは、<InlineMath math="\hat{\Pi}\tau_2 = Z^2 - c = :Z^2:" /> で、期待値が <InlineMath math="0" /> になる。<InlineMath math="\tau_3" /> では、部分的な発散（<InlineMath math="\tau_3" /> の中の <InlineMath math="\tau_2" /> にあたる部分）も引く必要があり、<InlineMath math="\hat{\Pi}\tau_3 = Z^3 - 3cZ = :Z^3:" /> となる。Proposition 5.5-1 より、<InlineMath math="E[:Z^2:] = 0" /> で、<InlineMath math="c = 1" /> のとき、<InlineMath math="E[(:Z^3:)^2] = 6" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">BPHZ モデルについて、次の定理が成り立ちます。</p>

            <p className="leading-relaxed">BPHZ モデルは、各項ごとに決まる規則で、発散する定数を引いたモデルです。ノイズを滑らかにした極限でも、このモデルが収束することを、次の定理で述べます。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (BPHZ モデルの収束)">
                <p>局所的に劣臨界な方程式と、ノイズの平滑化 <InlineMath math="\xi_\epsilon \to \xi" /> について、BPHZ モデル <InlineMath math="\hat{\Pi}^\epsilon" /> は、<InlineMath math="\epsilon \to 0" /> で、確率の意味で、あるモデル <InlineMath math="\hat{\Pi}" /> に収束する。極限は、平滑化の仕方によらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>証明の概略を述べる。各記号 <InlineMath math="\tau" /> のモデルの値は、ガウス変数の積（ウィーナー・カオス）なので、<InlineMath math="\hat{\Pi}^\epsilon_x\tau" /> の分散は、ファインマン図に似た、積分の和で書ける。BPHZ の「森の公式」で、部分的な発散を順に引くと、各積分の発散の次数が、次数の勘定（power counting）で、劣臨界性の条件により有限個の項を除いて収束する。高次モーメントは、ガウス変数の超縮小性（Proposition 4.3-1 と同じ形）で、分散から従い、コルモゴロフの連続性定理（Theorem 4.3-1）の類似で、モデルのノルムの収束が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">繰り込みの任意性</h2>

            <p className="leading-relaxed">繰り込みの定数は、一意には決まらず、有限個の自由度が残ります。</p>

            <ContentBox type="example" title="Example 5.6-4 (ウィック定数の任意性)">
                <p><InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> 方程式で、ウィック定数 <InlineMath math="c_N" /> を、<InlineMath math="c_N + a" />（<InlineMath math="a" /> は <InlineMath math="N" /> によらない定数）に取りかえた方程式 <InlineMath math="\partial_tu_N = \Delta u_N - (u_N^3 - 3(c_N + a)u_N) + \xi_N" /> を考える。<InlineMath math="-(u^3 - 3cu - 3au)" /> の <InlineMath math="+3au" /> の項だけ、元の方程式と異なる。したがって、極限は、<InlineMath math="\partial_tu = \Delta u - :u^3: + 3a\,u + \xi" /> の解（質量の項 <InlineMath math="3au" /> が加わった方程式）である。<InlineMath math="a = 0.1" /> のとき、係数は <InlineMath math="3a = 0.3" /> で、元の定数 <InlineMath math="c_{20} = 1.5385" /> に対して、<InlineMath math="c_{20} + 0.1 = 1.6385" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">「繰り込みの物理的な意味」について、ここで補足を加えます。</p>

            <ContentBox type="remark" title="繰り込みの物理的な意味">
                <p>場の量子論では、ラグランジアンのパラメータ（結合定数、質量）は、切断のスケールに依存して選ばないと、極限が存在しません。これが繰り込みで、切断を取り去った極限で、物理量は、有限個の「繰り込まれたパラメータ」だけで決まります。正則構造の言葉では、繰り込みの任意性が、方程式の係数の有限次元の群（繰り込み群）の作用に対応し、Example 5.6-4 の <InlineMath math="a" /> は、その一例（質量の再定義）です。</p>
                <p>次の章では、これらの特異な方程式から、再び「適切な」方程式に戻り、双曲型・楕円型の方程式と、解の長時間挙動（不変測度とエルゴード性）を扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、「繰り込みの物理的な意味」を含むこの節の内容を、短くまとめます。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>方程式が劣臨界とは、非線形項の次数が、方程式の左辺の次数より真に大きいことをいう。<InlineMath math="\Phi^4" /> は <InlineMath math="d < 4" />（<InlineMath math="4 - d = 3, 2, 1" />）、KPZ は劣臨界（差 <InlineMath math="1/2" />）である。</li>
                    <li>BPHZ モデルは、次数が負の記号のモデルの値から、期待値が <InlineMath math="0" /> になるまで定数を引いて定める。<InlineMath math="d = 2" /> の <InlineMath math="\Phi^4" /> では、ウィック冪 <InlineMath math=":Z^2:" />、<InlineMath math=":Z^3:" /> がこれにあたる。</li>
                    <li>劣臨界な方程式で、BPHZ モデルは収束し、極限は平滑化によらない。繰り込みの任意性は、方程式の係数の有限個の変更（たとえば質量項 <InlineMath math="3au" />）にあたる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
