import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function InfiniteFundamentalTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">準備がそろいました。位相を使うと、基本定理は有限次の場合と同じ形で成り立ちます。「部分群」を「閉部分群」に置き換えればよいのです。以下、<InlineMath math="K/F" /> はガロア拡大、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">主定理</h2>

            <p className="leading-relaxed">対応の片方、体から部分群を作って体に戻すと元に戻ることは、有限次と同じです。問題はもう一方です。まず、固定体をとってから固定群をとると何が得られるかを調べます。</p>

            <ContentBox type="lemma" title="Lemma 4.4-1 (固定群と閉包)">
                <p><InlineMath math="H" /> を <InlineMath math="G" /> の部分群とすると、<InlineMath math="\mathrm{Gal}(K/K^H)" /> は <InlineMath math="H" /> の閉包 <InlineMath math="\overline{H}" /> に等しい。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Gal}(K/K^H)" /> は閉である。<InlineMath math="\sigma" /> が <InlineMath math="\alpha \in K^H" /> を動かすなら、<InlineMath math="\alpha" /> を含む有限次ガロア拡大 <InlineMath math="E" /> について <InlineMath math="\sigma \mathrm{Gal}(K/E)" /> の元はすべて <InlineMath math="\alpha" /> を動かすからである。よって <InlineMath math="\overline{H} \subset \mathrm{Gal}(K/K^H)" /> である。</p>
                <p className="mt-2">逆に <InlineMath math="\sigma \in \mathrm{Gal}(K/K^H)" /> とし、有限次ガロア部分拡大 <InlineMath math="N" /> をとる。<InlineMath math="H" /> の <InlineMath math="N" /> への制限の像 <InlineMath math="H_N" /> の固定体は <InlineMath math="N \cap K^H" /> で、<InlineMath math="\sigma|_N" /> はこれを固定する。有限次の基本定理（3-10 体論I の Theorem 5.3-1）により <InlineMath math="\sigma|_N \in H_N" /> である。よって <InlineMath math="h|_N = \sigma|_N" /> となる <InlineMath math="h \in H" /> があり、<InlineMath math="\sigma \mathrm{Gal}(K/N)" /> は <InlineMath math="H" /> と交わる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">固定群をとると、もとの部分群の閉包が得られました。閉部分群に限れば元に戻るので、これで基本定理が証明できます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (無限次ガロア理論の基本定理)">
                <p>次の 2 つの写像は、互いに逆な、包含関係を逆転する全単射である。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> の閉部分群の全体から中間体の全体への写像 <InlineMath math="H \mapsto K^H" /></p>
                <p className="mt-2">(2) 中間体の全体から閉部分群の全体への写像 <InlineMath math="E \mapsto \mathrm{Gal}(K/E)" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>中間体 <InlineMath math="E" /> に対して <InlineMath math="K/E" /> もガロア拡大なので、Theorem 4.1-1 により <InlineMath math="K^{\mathrm{Gal}(K/E)} = E" /> である。<InlineMath math="\mathrm{Gal}(K/E)" /> は、Lemma 4.4-1 を <InlineMath math="H = \mathrm{Gal}(K/E)" /> に適用すればその閉包に等しいので、閉部分群である。閉部分群 <InlineMath math="H" /> に対しては Lemma 4.4-1 により <InlineMath math="\mathrm{Gal}(K/K^H) = H" /> である。包含の逆転は定義から明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡大の性質との対応</h2>

            <p className="leading-relaxed">拡大の性質と部分群の性質の対応も、有限次の場合と同様です。有限次の中間体は開部分群に、ガロアな中間体は正規部分群に対応します。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (開部分群と正規部分群)">
                <p><InlineMath math="E" /> を中間体、<InlineMath math="H = \mathrm{Gal}(K/E)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="E/F" /> が有限次であることと <InlineMath math="H" /> が開であることは同値で、このとき <InlineMath math="[G : H] = [E : F]" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="E/F" /> が正規であることと <InlineMath math="H" /> が正規部分群であることは同値で、このとき <InlineMath math="G/H \cong \mathrm{Gal}(E/F)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="E" /> が有限次なら、<InlineMath math="E" /> を含む有限次ガロア拡大 <InlineMath math="N" /> について <InlineMath math="\mathrm{Gal}(K/N) \subset H" /> なので <InlineMath math="H" /> は開である。<InlineMath math="G/H" /> は <InlineMath math="F" /> 上の埋め込み <InlineMath math="E \to K" /> と対応するので（<InlineMath math="K/F" /> は正規でガロア群の元は延長できる）、個数は <InlineMath math="[E : F]" /> である。逆に <InlineMath math="H" /> が開なら <InlineMath math="\mathrm{Gal}(K/N) \subset H" /> となる有限次の <InlineMath math="N" /> があり、<InlineMath math="E = K^H \subset N" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="g H g^{-1} = \mathrm{Gal}(K/gE)" /> なので、基本定理により <InlineMath math="H" /> が正規であることは、すべての <InlineMath math="g" /> で <InlineMath math="g E = E" /> であること、すなわち <InlineMath math="E/F" /> の正規性と同値である。同型は Theorem 4.1-1 の制限写像から得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対応するのは閉部分群だけです。では、閉でない部分群はどれくらいあるのでしょうか。平方根の体で数えると、指数 <InlineMath math="2" /> の部分群の大部分が閉でないことがわかります。</p>

            <ContentBox type="example" title="Example 4.4-1 (指数 2 の部分群)">
                <p>Example 4.1-2 の <InlineMath math="\displaystyle G \cong \prod \mathbb{Z}/2" /> は <InlineMath math="\mathbb{F}_2" /> ベクトル空間で、次元が非可算である。よって指数 <InlineMath math="2" /> の部分群（超平面）は非可算個ある。一方、<InlineMath math="\mathbb{Q}" /> の 2 次拡大で <InlineMath math="K" /> に含まれるものは可算個なので、開部分群でないものが大部分である。</p>
            </ContentBox>

            <p className="leading-relaxed">閉部分群の側は、有限次の場合と同じように具体的に書き下せます。<InlineMath math="3" /> 進整数の群で、閉部分群と中間体の対応を確かめます。</p>

            <ContentBox type="example" title="Example 4.4-2 (3 進整数の閉部分群)">
                <p><InlineMath math="\displaystyle K = \bigcup_n \mathbb{F}_{p^{3^n}}" />、<InlineMath math="G \cong \mathbb{Z}_3" /> とする。<InlineMath math="K" /> の中間体は、有限体の部分体の分類から <InlineMath math="\mathbb{F}_{p^{3^n}}" />（<InlineMath math="n \geq 0" />）と <InlineMath math="K" /> である。対応する閉部分群は <InlineMath math="3^n \mathbb{Z}_3" /> と <InlineMath math="0" /> で、これが <InlineMath math="\mathbb{Z}_3" /> の閉部分群のすべてである。</p>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>中間体の列と閉部分群の列は、包含の向きを逆にして対応する。</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">この定理により、絶対ガロア群の研究が、体の拡大の研究と同じになります。その発展の 1 つを紹介します。</p>

            <ContentBox type="remark" title="ガロア表現への展望">
                <p>絶対ガロア群 <InlineMath math="G_F" /> から行列群への連続な準同型をガロア表現といいます。クルル位相での連続性は、有限次の拡大の情報だけを読み取るという条件にあたります。整数論の中心的な対象の一つです。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、無限次ガロア理論を、位相を使って完成させました。次の章では、ガロア群の情報を加群の言葉で扱うコホモロジーへと進みます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathrm{Gal}(K/K^H)" /> は <InlineMath math="H" /> の閉包である。</li>
                    <li>中間体と閉部分群が 1 対 1 に対応する。</li>
                    <li>有限次拡大は開部分群に、正規拡大は閉正規部分群に対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
