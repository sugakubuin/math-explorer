import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_3_1 } from '../figures/Figures';

export default function ProfiniteGroups() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ガロア群の元は、有限群の元の整合的な族でした。この構造だけを、体を忘れて取り出したものが逆極限です。群、集合、環など、さまざまな対象に使える構成です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">逆極限</h2>

            <p className="leading-relaxed">順序集合 <InlineMath math="I" /> が有向であるとは、任意の <InlineMath math="i, j" /> に対して <InlineMath math="i, j \leq k" /> となる <InlineMath math="k" /> があることをいいます。有限次部分拡大の全体は、合成体をとれるので有向です。</p>

            <ContentBox type="definition" title="Definition 4.3-1 (逆系と逆極限)">
                <p>有向順序集合 <InlineMath math="I" /> の各元 <InlineMath math="i" /> に集合 <InlineMath math="X_i" /> が、<InlineMath math="i \leq j" /> に写像 <InlineMath math="\pi_{ij} : X_j \to X_i" /> が与えられ、<InlineMath math="\pi_{ii} = \mathrm{id}" /> と <InlineMath math="\pi_{ij} \pi_{jk} = \pi_{ik}" /> を満たすとき、<b>逆系（inverse system）</b>という。次の集合を<b>逆極限（inverse limit）</b>または射影極限といい、<InlineMath math="\displaystyle \varprojlim X_i" /> と書く。</p>
                <BlockMath math="\lbrace (x_i) \in \prod_i X_i \mid \pi_{ij}(x_j) = x_i \rbrace" />
                <p className="mt-2"><InlineMath math="X_i" /> が有限群で <InlineMath math="\pi_{ij}" /> が準同型のとき、離散位相の直積からの位相を入れた <InlineMath math="\displaystyle \varprojlim X_i" /> を<b>副有限群（profinite group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 4.3-1 (<InlineMath math="p" /> 進整数)</span>}>
                <p>(1) <InlineMath math="I = \mathbb{N}" />、<InlineMath math="X_n = \mathbb{Z}/p^n" />、<InlineMath math="\pi_{ij}" /> を自然な射影とした逆極限を <InlineMath math="\mathbb{Z}_p" /> と書き、<InlineMath math="p" /> <b>進整数</b>の群という。</p>
                <p className="mt-2">(2) <InlineMath math="I" /> を整除関係で順序づけた正の整数の全体、<InlineMath math="X_n = \mathbb{Z}/n" /> とした逆極限を <InlineMath math="\hat{\mathbb{Z}}" /> と書く。中国剰余定理により <InlineMath math="\displaystyle \hat{\mathbb{Z}} \cong \prod_p \mathbb{Z}_p" /> である。</p>
            </ContentBox>

            <Figure label="Figure 4.3-1" caption={<><InlineMath math="\mathbb{Z}/3^n" /> の逆系。上の段への写像は法を下げる射影である。</>}>
                <Fig4_3_1 />
            </Figure>

            <p className="leading-relaxed">逆極限の定義は簡単ですが、整合的な族が 1 つも存在しない可能性があります。有限集合の逆系では、必ず存在します。コンパクト性がその理由です。</p>

            <ContentBox type="lemma" title="Lemma 4.3-1 (逆極限の非空性)">
                <p><InlineMath math="(X_i)" /> が空でない有限集合の逆系ならば、<InlineMath math="\displaystyle \varprojlim X_i" /> は空でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>直積 <InlineMath math="\displaystyle P = \prod X_i" /> はチコノフの定理によりコンパクトである。<InlineMath math="j \leq k" /> ごとに <InlineMath math="C_{jk} = \lbrace x \in P \mid \pi_{jk}(x_k) = x_j \rbrace" /> は閉集合である。有限個の条件に現れる添字の上界 <InlineMath math="m" /> をとり、<InlineMath math="x_m \in X_m" /> を 1 つ選んで他の成分を射影で定めれば、それらの条件はすべて満たされる。よって有限交叉性があり、コンパクト性から全体の共通部分は空でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆極限は直積の部分集合なので、位相的な性質は直積から受け継がれます。有限群の逆極限として得られる群を副有限群といい、位相の性質だけで特徴づけることもできます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (副有限群の性質と特徴づけ)">
                <p>(1) 副有限群はコンパクトハウスドルフな位相群で、開正規部分群の全体が単位元の基本近傍系をなす。</p>
                <p className="mt-2">(2) 逆に、そのような位相群 <InlineMath math="G" /> は、次の同型により副有限群である。</p>
                <BlockMath math="G \cong \varprojlim_{N} G/N" />
                <p className="mt-2">ここで <InlineMath math="N" /> は開正規部分群全体を動く。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 整合条件は閉条件なので、<InlineMath math="\displaystyle \varprojlim G_i" /> は直積の閉部分群で、コンパクトハウスドルフである。射影の核は開正規部分群で、直積位相の定義と有向性から基本近傍系になる。</p>
                <p className="mt-2">(2) <InlineMath math="N" /> は指数有限なので <InlineMath math="G/N" /> は有限群である（Corollary 4.2-1 の証明と同じ議論）。自然な写像 <InlineMath math="\displaystyle G \to \varprojlim G/N" /> の核は <InlineMath math="\displaystyle \bigcap N" /> で、ハウスドルフ性と基本近傍系の条件から自明である。整合的な族 <InlineMath math="(g_N N)" /> に対して、閉集合族 <InlineMath math="g_N N" /> は有限交叉性をもつので、コンパクト性から共通の元がある。よって全射である。コンパクト空間からハウスドルフ空間への連続全単射は同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロア群の副有限構造</h2>

            <p className="leading-relaxed">ガロア群は、まさに副有限群の例です。有限次部分拡大のガロア群が、逆系をなします。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (ガロア群は副有限群)">
                <p><InlineMath math="K/F" /> をガロア拡大とする。有限次ガロア部分拡大 <InlineMath math="E" /> を包含で順序づけると、次の位相群の同型が得られる。</p>
                <BlockMath math="\mathrm{Gal}(K/F) \cong \varprojlim_{E} \mathrm{Gal}(E/F)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>合成体 <InlineMath math="E_1 E_2" /> があるので添字は有向で、射影は制限写像である。右辺は整合的な族の全体であり、Theorem 4.1-2 と Theorem 4.2-2 の証明により、<InlineMath math="\iota" /> は左辺から右辺への同相な群同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">逆に、任意の副有限群は、あるガロア群として現れます。整数を <InlineMath math="p" /> の冪で割った余りを貼り合わせた <InlineMath math="p" /> 進整数が、基本的な例です。</p>

            <ContentBox type="example" title={<span>Example 4.3-2 (<InlineMath math="p" /> 進整数とガロア群)</span>}>
                <p><InlineMath math="\displaystyle K = \bigcup_n \mathbb{F}_{p^{3^n}}" /> では <InlineMath math="\mathrm{Gal}(\mathbb{F}_{p^{3^n}}/\mathbb{F}_p) \cong \mathbb{Z}/3^n" />（フロベニウスが <InlineMath math="1" /> に対応）で、制限は自然な射影である。よって <InlineMath math="\mathrm{Gal}(K/\mathbb{F}_p) \cong \mathbb{Z}_3" /> である。Example 4.1-3 の <InlineMath math="\sigma" /> は、<InlineMath math="3" /> 進整数 <InlineMath math="-1/2" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">副有限群は、数論で基本的な対象です。別の特徴づけや使われ方を補足します。</p>

            <ContentBox type="remark" title="副有限群の別の特徴づけ">
                <p>副有限群は、コンパクトハウスドルフで完全不連結な位相群と同じものになることが知られています。抽象群が与えられたとき、その有限商をすべて集めた逆極限を副有限完備化といいます。<InlineMath math="\hat{\mathbb{Z}}" /> は <InlineMath math="\mathbb{Z}" /> の副有限完備化です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、逆極限と副有限群を導入し、ガロア群がその例であることを示しました。次の節で、無限次の基本定理を完成させます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限群の逆系の逆極限が副有限群である。</li>
                    <li>空でない有限集合の逆極限は空でない。</li>
                    <li>副有限群は、開正規部分群が単位元の基本近傍系をなすコンパクトハウスドルフ群と同じである。</li>
                    <li>ガロア群は有限次部分拡大のガロア群の逆極限である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
