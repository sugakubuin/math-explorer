import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ErlangenProgramme() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                この章までに、ユークリッド幾何、アフィン幾何、射影幾何、双曲幾何、球面幾何・楕円幾何と、多くの幾何学を見てきました。1872 年、クライン（F. Klein）は、エルランゲン大学の教授就任講演で、これらを統一する見方を提案しました。それは、「幾何学とは、ある変換群の下で不変な性質を調べる学問である」というものです（エルランゲン・プログラム）。この節では、この考え方を整理し、アフィン幾何や双曲幾何が射影幾何の部分幾何として得られることを見ます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">変換群と幾何</h2>

            <p className="leading-relaxed">
                クラインの立場では、空間と変換群の組が幾何を定めます。
            </p>

            <ContentBox type="definition" title="Definition 7.3-1 (幾何と不変量)">
                <p>集合 <InlineMath math="X" /> と、その変換群 <InlineMath math="G" /> の組 <InlineMath math="(X, G)" /> を（クラインの意味での）<b>幾何</b>という。図形 <InlineMath math="F, F' \subset X" /> が<b>合同</b>であるとは、<InlineMath math="g(F) = F'" /> となる <InlineMath math="g \in G" /> が存在することと定める。<InlineMath math="G" /> の作用で変わらない量や性質を、<InlineMath math="G" /> の<b>不変量（invariant）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.3-1 (これまで見た幾何)">
                <p><InlineMath math="(\mathbb{R}^2, E(2))" /> はユークリッド幾何で、不変量は長さと角度である。<InlineMath math="(\mathbb{R}^2, \mathrm{Aff}(2))" /> はアフィン幾何で、平行性、共線 3 点の長さの比、面積比が不変量である。<InlineMath math="(\mathbb{P}^2, PGL_3(\mathbb{R}))" /> は射影幾何で、共線性と複比が不変量である。<InlineMath math="(\mathbb{H}, PSL_2(\mathbb{R}))" /> は双曲幾何、<InlineMath math="(S^2, O(3))" /> は球面幾何である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                変換群が大きいほど、不変量は少なくなり、「合同」の範囲は広がります。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-1 (部分群と不変量)">
                <p><InlineMath math="G \subset G'" /> ならば、<InlineMath math="G'" /> の不変量は <InlineMath math="G" /> の不変量でもあり、<InlineMath math="G" /> に関して合同な図形は <InlineMath math="G'" /> に関しても合同である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G'" /> のすべての元で保たれる量は、<InlineMath math="G \subset G'" /> の元でも保たれる。また、<InlineMath math="g(F) = F'" /> を満たす <InlineMath math="g \in G" /> は、<InlineMath math="G'" /> の元でもある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                平面の幾何の例で、この階層を確認します。
            </p>

            <ContentBox type="example" title="Example 7.3-2 (幾何の階層)">
                <p>平面の変換群には、次の包含関係がある。</p>
                <BlockMath math="E(2) \subset \mathrm{Sim}(2) \subset \mathrm{Aff}(2) \subset PGL_3(\mathbb{R})" />
                <p>長さは <InlineMath math="E(2)" /> の不変量だが、相似変換群 <InlineMath math="\mathrm{Sim}(2)" /> では、長さの比と角が不変量として残る。<InlineMath math="\mathrm{Aff}(2)" /> では平行性と共線 3 点の長さの比が、<InlineMath math="PGL_3(\mathbb{R})" /> では共線性と複比が残る。正三角形と一般の三角形は、<InlineMath math="E(2)" /> や <InlineMath math="\mathrm{Sim}(2)" /> では合同でないが、<InlineMath math="\mathrm{Aff}(2)" /> では合同である（Corollary 2.4-1）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アフィン幾何は、射影幾何の中で、無限遠直線を固定したものとして得られます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-2 (アフィン幾何は射影幾何の部分幾何)">
                <p><InlineMath math="\mathbb{P}^2" /> で無限遠直線 <InlineMath math="z = 0" /> を保つ射影変換の全体は、次の形の行列で与えられ、<InlineMath math="\mathrm{Aff}(2)" /> と同型である。</p>
                <BlockMath math="\begin{pmatrix} A & b \\ 0 & 1 \end{pmatrix} \quad (A \in GL_2(\mathbb{R}),\ b \in \mathbb{R}^2)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>行列 <InlineMath math="M" /> が直線 <InlineMath math="z = 0" /> を保つことは、<InlineMath math="z = 0" /> ならば <InlineMath math="Mx" /> の第 3 成分が <InlineMath math="0" /> になること、すなわち第 3 行が <InlineMath math="(0, 0, c)" /> の形であることと同値である。<InlineMath math="M" /> は定数倍の違いを除いて決まるので <InlineMath math="c = 1" /> としてよく、このとき <InlineMath math="M = \begin{pmatrix} A & b \\ 0 & 1 \end{pmatrix}" /> で、<InlineMath math="\det M = \det A \neq 0" /> である。<InlineMath math="z = 1" /> のアフィン平面への作用は <InlineMath math="x \mapsto Ax + b" /> で、これはアフィン変換である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分幾何としての非ユークリッド幾何</h2>

            <p className="leading-relaxed">
                クラインモデル（§6.4）は、双曲幾何も射影幾何の部分幾何であることを示しています。
            </p>

            <ContentBox type="proposition" title="Proposition 7.3-3 (双曲幾何は射影幾何の部分幾何)">
                <p>単位円 <InlineMath math="x^2 + y^2 - z^2 = 0" /> を保つ <InlineMath math="PGL_3(\mathbb{R})" /> の部分群 <InlineMath math="PO(2, 1)" /> は、クラインモデルに距離を保つ変換として作用する。（実際には、これがクラインモデルの等長変換全体をなすが、証明は省略する。）</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="PO(2, 1)" /> の元は、Theorem 6.4-1 により、<InlineMath math="\mathbb{K}" /> を <InlineMath math="\mathbb{K}" /> に移し、距離 <InlineMath math="d_K" /> を保つ。単位円を保つ射影変換の全体は部分群をなし、各元は円板の内部を内部に移す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.3-3 (クラインの視点)">
                <p>射影平面で、不変にする図形を替えると、異なる幾何が得られる。実の非退化二次曲線 <InlineMath math="x^2 + y^2 - z^2 = 0" /> を保つ群は、双曲幾何を与える。虚の二次曲線 <InlineMath math="x^2 + y^2 + z^2 = 0" /> を保つ群 <InlineMath math="PO(3)" /> は、楕円幾何の運動群である（Proposition 7.2-3）。無限遠直線上の 2 点 <InlineMath math="[1 : \pm i : 0]" />（円環点）を保つ群は、ユークリッド幾何の相似変換群 <InlineMath math="\mathrm{Sim}(2)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                エルランゲン・プログラムの歴史的な意義を補足します。
            </p>

            <ContentBox type="remark" title="エルランゲン・プログラムの意義">
                <p>クラインのエルランゲン・プログラム（1872 年）は、幾何学を「変換群の下で不変な性質の研究」として捉える立場です。この見方により、一見無関係な幾何学が、群の包含関係によって整理されました。現代では、この考えは、等質空間 <InlineMath math="G/H" /> の幾何や、さらにカルタン幾何へと発展しています。群論の基礎は、2-8 で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                以上を整理します。
            </p>

            <ContentBox type="note" title="§7.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>幾何とは空間と変換群の組であり、不変量が幾何の性質を決める（Definition 7.3-1）。</li>
                    <li>変換群が大きいほど不変量は少なく、幾何は階層をなす（Proposition 7.3-1、Example 7.3-2）。</li>
                    <li>アフィン幾何は、射影幾何の中で無限遠直線を保つ部分幾何である（Proposition 7.3-2）。</li>
                    <li>双曲幾何も、単位円を保つ射影変換群による部分幾何である（Proposition 7.3-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
