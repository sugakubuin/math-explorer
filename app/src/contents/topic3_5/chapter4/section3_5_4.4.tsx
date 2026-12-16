import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ClassificationOfSecondOrderPDEs() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                熱方程式、波動方程式、ラプラス方程式は、どれも 2 階の線形方程式ですが、解の性質はまったく異なります。この違いは、最高階の部分（主部）の係数だけで決まる「型」によって説明されます。この節では、2 変数の 2 階線形 PDE を楕円型・放物型・双曲型に分類し、座標変換で標準形に直す方法を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2階の方程式は、熱の拡散、波の伝播、定常状態という異なる現象を記述します。解き方や課すべき条件もそれぞれ違うので、与えられた方程式がどの仲間かを最初に見分けることが大切です。</p>
            <p className="leading-relaxed">この節はその見分け方を扱います。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">2 変数 2 階線形 PDE の分類</h2>

            <p className="leading-relaxed">
                2 階の項の係数を対称行列にまとめ、その行列式の符号で分類します。2 次曲線の分類（楕円・放物線・双曲線）と同じ考え方です。
            </p>

            <ContentBox type="definition" title="Definition 4.4-1 (型の分類)">
                <p>2 変数の 2 階線形 PDE</p>
                <BlockMath math="Au_{xx} + 2Bu_{xy} + Cu_{yy} + Du_x + Eu_y + Fu = G" />
                <p>（係数は <InlineMath math="x, y" /> の関数）について、点 <InlineMath math="(x, y)" /> での判別式 <InlineMath math="B^2 - AC" /> が負なら<b>楕円型</b>、0 なら<b>放物型</b>、正なら<b>双曲型</b>という。行列 <InlineMath math="Q = \begin{pmatrix}A&B\\B&C\end{pmatrix}" /> を主部の係数行列といい、<InlineMath math="B^2 - AC = -\det Q" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (型の判定)">
                <p>ラプラス方程式 <InlineMath math="u_{xx} + u_{yy} = 0" /> は <InlineMath math="B^2 - AC = -1 < 0" /> で楕円型である。熱方程式 <InlineMath math="u_t = u_{xx}" />（<InlineMath math="y = t" />）は <InlineMath math="A = 1" />、<InlineMath math="B = C = 0" /> で放物型である。波動方程式 <InlineMath math="u_{tt} - u_{xx} = 0" /> は <InlineMath math="B^2 - AC = 1 > 0" /> で双曲型である。</p>
                <p>トリコミ方程式 <InlineMath math="yu_{xx} + u_{yy} = 0" /> は <InlineMath math="B^2 - AC = -y" /> なので、<InlineMath math="y > 0" /> で楕円型、<InlineMath math="y < 0" /> で双曲型、<InlineMath math="y = 0" /> で放物型であり、領域によって型が変わる。この方程式は音速を超える流れ（遷音速流）のモデルに現れる。</p>
            </ContentBox>

            <p className="leading-relaxed">分類は座標の取り方を変えても変わらないので、都合のよい座標を選んで考えることができます。</p>

            <p className="leading-relaxed">
                係数が定数のときは、線形な座標変換で主部を簡単な形に直せます。
            </p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (定数係数の標準形)">
                <p>係数 <InlineMath math="A, B, C" /> が定数で、<InlineMath math="Q \neq O" /> とする。新しい座標 <InlineMath math="(\xi, \eta)^T = M(x, y)^T" />（<InlineMath math="M" /> は正則行列）に変換して <InlineMath math="u(x, y) = v(\xi, \eta)" /> とおくと、主部の係数行列は <InlineMath math="MQM^T" /> になる。適当な <InlineMath math="M" /> を選ぶと、主部は（全体の符号を除いて）</p>
                <p>楕円型では <InlineMath math="v_{\xi\xi} + v_{\eta\eta}" />、双曲型では <InlineMath math="v_{\xi\eta}" />、放物型では <InlineMath math="v_{\eta\eta}" /></p>
                <p>になる。型は座標変換で変わらない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律から <InlineMath math="(u_x, u_y)^T = M^T(v_\xi, v_\eta)^T" /> であり、もう一度微分するとヘッセ行列について <InlineMath math="\nabla^2u = M^T(\nabla^2v)M" /> となる。主部は <InlineMath math="\mathrm{tr}(Q\nabla^2u)" /> と書けるので</p>
                <BlockMath math="\mathrm{tr}(Q\,M^T\nabla^2v\,M) = \mathrm{tr}(MQM^T\,\nabla^2v)" />
                <p>であり、新しい係数行列は <InlineMath math="MQM^T" /> である。<InlineMath math="\det(MQM^T) = (\det M)^2\det Q" /> なので、<InlineMath math="\det Q" /> の符号、すなわち型は変わらない。</p>
                <p>対称行列 <InlineMath math="Q" /> は直交行列 <InlineMath math="R" /> で <InlineMath math="RQR^T = \mathrm{diag}(\lambda_1, \lambda_2)" /> と対角化できる。さらに <InlineMath math="\lambda_i \neq 0" /> の成分を <InlineMath math="1/\sqrt{|\lambda_i|}" /> 倍するスケーリングを合成すると、係数行列は対角成分が <InlineMath math="\pm 1" /> または 0 の対角行列になる。楕円型では <InlineMath math="\lambda_1\lambda_2 > 0" /> なので <InlineMath math="\pm I" /> になり、主部は <InlineMath math="\pm(v_{\xi\xi} + v_{\eta\eta})" /> である。放物型では一方の固有値が 0 なので、主部は <InlineMath math="\pm v_{\eta\eta}" /> にできる。双曲型では <InlineMath math="\mathrm{diag}(1, -1)" /> にでき、主部 <InlineMath math="v_{\xi\xi} - v_{\eta\eta}" /> に対してさらに <InlineMath math="\xi' = \xi + \eta" />、<InlineMath math="\eta' = \xi - \eta" /> と変換すると <InlineMath math="4v_{\xi'\eta'}" /> になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                双曲型では、主部を 1 階の微分作用素の積に因数分解すると、変換を直接見つけられます。
            </p>

            <ContentBox type="example" title="Example 4.4-2 (双曲型方程式の一般解)">
                <p><InlineMath math="u_{xx} + 4u_{xy} + 3u_{yy} = 0" /> は <InlineMath math="B^2 - AC = 4 - 3 = 1 > 0" /> で双曲型である。主部は</p>
                <BlockMath math="(\partial_x + \partial_y)(\partial_x + 3\partial_y)u = 0" />
                <p>と因数分解できる。<InlineMath math="\partial_x + \partial_y" /> は <InlineMath math="x - y" /> の関数を、<InlineMath math="\partial_x + 3\partial_y" /> は <InlineMath math="3x - y" /> の関数を消すので、<InlineMath math="\xi = x - y" />、<InlineMath math="\eta = 3x - y" /> とおく。連鎖律から <InlineMath math="\partial_x + \partial_y = 2\partial_\eta" />、<InlineMath math="\partial_x + 3\partial_y = -2\partial_\xi" /> なので、方程式は <InlineMath math="-4v_{\xi\eta} = 0" /> になる。<InlineMath math="\eta" /> で積分してから <InlineMath math="\xi" /> で積分すると、一般解は</p>
                <BlockMath math="u = F(x - y) + G(3x - y)" />
                <p>である（<InlineMath math="F, G" /> は任意の <InlineMath math="C^2" /> 関数）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">型の判定と標準形への変換がわかったので、代表的な方程式に適用します。標準形にすると、一般解がすぐに読み取れる場合があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">分類の物理的意味</h2>

            <p className="leading-relaxed">座標変換の行列を選ぶ手がかりは、主部の因数分解や平方完成にあります。</p>

            <p className="leading-relaxed">
                波動方程式と放物型の例で、標準形への変換と一般解を求めます。
            </p>

            <ContentBox type="example" title="Example 4.4-3 (波動方程式の一般解)">
                <p><InlineMath math="u_{tt} = c^2u_{xx}" />（<InlineMath math="c > 0" />）で <InlineMath math="\xi = x + ct" />、<InlineMath math="\eta = x - ct" /> とおくと、<InlineMath math="\partial_t = c(\partial_\xi - \partial_\eta)" />、<InlineMath math="\partial_x = \partial_\xi + \partial_\eta" /> なので</p>
                <BlockMath math="u_{tt} - c^2u_{xx} = -4c^2v_{\xi\eta}" />
                <p>である。よって方程式は <InlineMath math="v_{\xi\eta} = 0" /> となり、一般解は</p>
                <BlockMath math="u = F(x + ct) + G(x - ct)" />
                <p>である。左右に速さ <InlineMath math="c" /> で進む 2 つの波の和であり、§6.2 のダランベールの公式の基礎になる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-4 (放物型方程式の一般解)">
                <p><InlineMath math="u_{xx} + 2u_{xy} + u_{yy} = 0" /> は <InlineMath math="B^2 - AC = 1 - 1 = 0" /> で放物型であり、主部は <InlineMath math="(\partial_x + \partial_y)^2u" /> である。<InlineMath math="\xi = x - y" />、<InlineMath math="\eta = y" /> とおくと <InlineMath math="\partial_x = \partial_\xi" />、<InlineMath math="\partial_y = -\partial_\xi + \partial_\eta" /> なので <InlineMath math="\partial_x + \partial_y = \partial_\eta" /> であり、方程式は <InlineMath math="v_{\eta\eta} = 0" /> となる。よって <InlineMath math="v = F(\xi) + \eta G(\xi)" />、すなわち</p>
                <BlockMath math="u = F(x - y) + yG(x - y)" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここからの章では、この3つの型を代表する方程式を順に詳しく調べます。</p>

            <p className="leading-relaxed">
                3 つの型は、それぞれ異なる物理現象に対応しています。
            </p>

            <ContentBox type="remark" title="型の物理的意味">
                <p>双曲型方程式は、有限の速さで伝わる波を表し、データの不連続は特性曲線に沿って伝わります（§6.2）。放物型方程式は拡散を表し、時間の向きが区別され、解は瞬時になめらかになります（§7.1）。楕円型方程式は時間変化のない平衡状態を表し、境界値によって領域全体の解が決まり、解は内部で常になめらかです（§8.1）。型は座標変換で変わらない（Theorem 4.4-1）ので、方程式の本質的な性質です。3 変数以上でも、主部の係数行列の固有値の符号によって同様に分類されます。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「2階線形PDEの分類」について見てきました。最後に、要点をまとめておきます。次の第5章では「分離変数法とシュトゥルム＝リウヴィル問題」を学びます。
            </p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>2 変数の 2 階線形 PDE は、判別式 <InlineMath math="B^2 - AC" /> の符号で楕円型・放物型・双曲型に分類される。</li>
                    <li>座標変換で主部の係数行列は <InlineMath math="MQM^T" /> に変わり、型は保たれる。</li>
                    <li>定数係数の場合、主部は <InlineMath math="v_{\xi\xi} + v_{\eta\eta}" />、<InlineMath math="v_{\eta\eta}" />、<InlineMath math="v_{\xi\eta}" /> の標準形に直せる。</li>
                    <li>双曲型は主部の因数分解から一般解が得られ、波動方程式の一般解は <InlineMath math="F(x + ct) + G(x - ct)" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
