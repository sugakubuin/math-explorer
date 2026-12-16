import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BasicPDEConcepts() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ここまでは 1 つの独立変数（時間）についての微分方程式を扱ってきました。温度分布や弦の変位のように、時間と空間の両方に依存する量の法則は、複数の変数についての偏導関数を含む方程式で表されます。この節では、偏微分方程式の基本的な用語と、解を定めるために課す条件の種類を整理します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">未知関数が複数の変数に依存すると、解の自由度は一気に大きくなります。そのため、方程式だけでなく、どのような条件を追加するかが、問題の意味を決めることになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">PDE の分類と線形性</h2>

            <p className="leading-relaxed">
                偏導関数を下付き添字で表します。たとえば <InlineMath math="u_t = \partial u/\partial t" />、<InlineMath math="u_{xx} = \partial^2u/\partial x^2" /> です。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (偏微分方程式・階数・古典解)">
                <p>2 つ以上の独立変数を持つ未知関数 <InlineMath math="u" /> とその偏導関数の間の関係式を<b>偏微分方程式</b>（PDE）という。現れる偏導関数の最高階数を方程式の<b>階数</b>という。<InlineMath math="k" /> 階の方程式に対して、領域で <InlineMath math="C^k" /> 級であり、各点で方程式を満たす関数を<b>古典解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (古典解の確認)">
                <p><InlineMath math="u = x^2 - y^2" /> は <InlineMath math="u_{xx} + u_{yy} = 2 - 2 = 0" /> なので、2 階のラプラス方程式の古典解である。<InlineMath math="u = e^{-t}\sin x" /> は</p>
                <BlockMath math="u_t = -e^{-t}\sin x = u_{xx}" />
                <p>なので、熱方程式 <InlineMath math="u_t = u_{xx}" /> の古典解である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ODE と同じく、PDE の扱いやすさは線形かどうかで大きく変わります。
            </p>

            <ContentBox type="definition" title="Definition 4.1-2 (線形・準線形・非線形 PDE)">
                <p>方程式が <InlineMath math="Lu = f" />（<InlineMath math="L" /> は係数が独立変数だけに依存する線形微分作用素、<InlineMath math="f" /> は与えられた関数）の形のとき<b>線形</b>といい、<InlineMath math="f = 0" /> なら<b>斉次</b>という。最高階の偏導関数について線形（その係数が <InlineMath math="u" /> と低階の偏導関数に依存してよい）な方程式を<b>準線形</b>という。そうでない方程式を<b>完全非線形</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-2 (PDE の分類)">
                <p>熱方程式 <InlineMath math="u_t = u_{xx}" />、波動方程式 <InlineMath math="u_{tt} = u_{xx}" />、ラプラス方程式 <InlineMath math="u_{xx} + u_{yy} = 0" /> は線形斉次である。<InlineMath math="u_t = u_{xx} + u^2" /> は最高階の部分が線形で非線形項が低階だけにある（半線形）。バーガーズ方程式 <InlineMath math="u_t + uu_x = 0" /> は 1 階の偏導関数の係数に <InlineMath math="u" /> を含むので準線形である。<InlineMath math="u_t + u_x^2 = 0" /> は最高階の偏導関数について線形でないので完全非線形である。</p>
            </ContentBox>

            <p className="leading-relaxed">斉次の線形方程式のこの性質は、行列の連立1次方程式の解がベクトル空間をなすことに対応します。</p>

            <p className="leading-relaxed">
                線形斉次方程式では、解を重ね合わせることができます。これは §5.1 の分離変数法の基礎です。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (重ね合わせの原理)">
                <p><InlineMath math="L" /> を線形微分作用素とする。<InlineMath math="u_1, \ldots, u_N" /> が <InlineMath math="Lu = 0" /> の古典解ならば、任意の定数 <InlineMath math="c_1, \ldots, c_N" /> について <InlineMath math="\sum c_iu_i" /> も解である。また <InlineMath math="u_p" /> が <InlineMath math="Lu = f" /> の解なら、<InlineMath math="Lu = f" /> の任意の解は <InlineMath math="u_p" /> と斉次方程式の解の和である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>偏微分は線形なので <InlineMath math="L(\sum c_iu_i) = \sum c_iLu_i = 0" /> である。<InlineMath math="Lu = f" /> なら <InlineMath math="L(u - u_p) = f - f = 0" /> なので、<InlineMath math="u - u_p" /> は斉次方程式の解である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">非線形の場合には別の工夫が必要になります。</p>

            <p className="leading-relaxed">
                非線形方程式では、この原理が成り立ちません。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (重ね合わせの成立と破綻)">
                <p><InlineMath math="e^{-n^2t}\sin nx" /> は熱方程式の解なので、有限和 <InlineMath math="\displaystyle \sum_{n=1}^Nb_ne^{-n^2t}\sin nx" /> も解である。一方 <InlineMath math="u = x/(1 + t)" /> はバーガーズ方程式の解である。実際</p>
                <BlockMath math="u_t + uu_x = -\frac{x}{(1 + t)^2} + \frac{x}{1 + t}\cdot\frac{1}{1 + t} = 0" />
                <p>である。しかし <InlineMath math="2u" /> では <InlineMath math="-\frac{2x}{(1 + t)^2} + \frac{4x}{(1 + t)^2} \neq 0" /> となり、解ではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">線形性の有無が、解を組み合わせて新しい解を作れるかどうかを分けます。次に、多くの解の中から1つを選ぶための条件を整理します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">境界条件と初期条件の分類</h2>

            <p className="leading-relaxed">
                PDE の解は一般に任意関数を含むほど多いので、解を一つに定めるには付加条件が必要です。時間についての条件を初期条件、空間領域の境界での条件を境界条件といいます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-3 (初期条件と境界条件)">
                <p><InlineMath math="\Omega" /> を空間の領域、<InlineMath math="n" /> を境界 <InlineMath math="\partial\Omega" /> の外向き単位法線、<InlineMath math="\partial u/\partial n = \nabla u\cdot n" /> とする。<InlineMath math="t = 0" /> での <InlineMath math="u" />（2 階の方程式では <InlineMath math="u_t" /> も）の値を指定する条件を<b>初期条件</b>という。境界条件は次のように分類される。</p>
                <p>(1) ディリクレ条件：<InlineMath math="u = g" />（<InlineMath math="\partial\Omega" /> 上）</p>
                <p>(2) ノイマン条件：<InlineMath math="\partial u/\partial n = g" />（<InlineMath math="\partial\Omega" /> 上）</p>
                <p>(3) ロバン条件：<InlineMath math="\partial u/\partial n + \alpha u = g" />（<InlineMath math="\partial\Omega" /> 上、<InlineMath math="\alpha" /> は定数）</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-4 (境界条件の物理的意味)">
                <p>両端を固定した弦では、端の変位が 0 なので <InlineMath math="u(0, t) = u(L, t) = 0" />（ディリクレ条件）である。端が自由に上下できる弦では張力の縦成分が 0 なので <InlineMath math="u_x = 0" />（ノイマン条件）である。棒の端で外気（温度 0）と熱交換する場合、ニュートンの冷却則から熱流束が温度に比例し、<InlineMath math="x = L" /> では <InlineMath math="u_x + hu = 0" />（ロバン条件、<InlineMath math="h > 0" />）となる。端が断熱されていれば <InlineMath math="u_x = 0" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">条件は多ければよいわけではなく、方程式の性質に合ったものを選ぶ必要があります。</p>

            <p className="leading-relaxed">
                条件の与え方によって、解が存在しなかったり、一つに定まらなかったりします。
            </p>

            <ContentBox type="remark" title="適切問題">
                <p>解が存在し、ただ一つであり、データ（初期値や境界値）の小さな変化に対して解も少ししか変わらない問題を、アダマールの意味で適切な問題といいます。どの方程式にどの条件を課すと適切になるかは方程式の型（§4.4）で決まり、たとえばラプラス方程式に初期値問題のような条件を課すと適切でなくなります。適切性については §9.4 で改めて扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「偏微分方程式の基本概念」の内容を、次にまとめます。続く §4.2 では「1階線形PDEと特性曲線法」に進みます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>偏微分方程式の階数は最高階の偏導関数の階数であり、古典解は必要な回数だけ連続微分可能で各点で方程式を満たす関数である。</li>
                    <li>PDE は線形、半線形、準線形、完全非線形に分類される。</li>
                    <li>線形斉次方程式では重ね合わせの原理が成り立つが、非線形方程式では成り立たない。</li>
                    <li>境界条件には、値を指定するディリクレ条件、法線微分を指定するノイマン条件、その組み合わせのロバン条件がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
