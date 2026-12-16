import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_2_1 } from '../figures/Figures';

export default function KanExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">部分圏で定義された関手を、全体に拡張したいことがあります。ぴったりの拡張がなくても、「最も良い近似」を普遍性で定めることができます。これがカン拡張で、極限や随伴もこの特別な場合になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">カン拡張の定義</h2>
            <p className="leading-relaxed">関手 <InlineMath math="K \colon \mathcal{M} \to \mathcal{C}" /> に沿って、<InlineMath math="T \colon \mathcal{M} \to \mathcal{A}" /> を <InlineMath math="\mathcal{C}" /> へ広げます。<InlineMath math="\mathcal{M}" /> が <InlineMath math="\mathcal{C}" /> の部分圏で、<InlineMath math="K" /> が包含関手の場合を考えると、わかりやすくなります。<InlineMath math="T" /> は部分圏だけで定義された関手で、それを <InlineMath math="\mathcal{C}" /> 全体で定義された関手に広げたいわけです。</p>

            <ContentBox type="definition" title="Definition 9.2-1 (カン拡張)">
                <p><InlineMath math="T" /> の <InlineMath math="K" /> に沿う<b>左カン拡張（left Kan extension）</b>とは、関手 <InlineMath math="L = \mathrm{Lan}_K T \colon \mathcal{C} \to \mathcal{A}" /> と自然変換 <InlineMath math="\eta \colon T \Rightarrow L K" /> の組で、次の性質をもつものである。任意の <InlineMath math="S \colon \mathcal{C} \to \mathcal{A}" /> と <InlineMath math="\alpha \colon T \Rightarrow S K" /> に対し、次を満たす <InlineMath math="\sigma \colon L \Rightarrow S" /> がただ1つ存在する。</p>
                <BlockMath math="\sigma K \circ \eta = \alpha" />
                <p>双対的に、<InlineMath math="\varepsilon \colon R K \Rightarrow T" /> をもつ普遍的な <InlineMath math="R = \mathrm{Ran}_K T" /> を<b>右カン拡張（right Kan extension）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.2-1 (余極限はカン拡張)">
                <p><InlineMath math="\mathcal{C}" /> が1点圏のとき、<InlineMath math="S" /> は <InlineMath math="\mathcal{A}" /> の対象 <InlineMath math="N" />、<InlineMath math="\alpha \colon T \Rightarrow S K" /> は <InlineMath math="T" /> からの余錐である。普遍性は余極限の定義と一致するので、<InlineMath math="\mathrm{Lan}_K T = \mathrm{colim}\, T" /> である。同様に、右カン拡張は極限である。</p>
            </ContentBox>

            <Figure label="Figure 9.2-1" caption={<>左カン拡張。一般の場合を示した。</>}>
                <Fig9_2_1 />
            </Figure>
            <p className="leading-relaxed">すべての <InlineMath math="T" /> に左カン拡張があれば、<InlineMath math="K" /> との合成の関手 <InlineMath math="K^{\ast} \colon S \mapsto S K" /> の左随伴が得られます（Theorem 6.1-2）。では、実際にはどう計算するのでしょうか。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">各点公式</h2>
            <p className="leading-relaxed">行き先が余完備ならば、各対象での値を余極限で書けます。公式に現れるコンマ圏は、<InlineMath math="c" /> への射 <InlineMath math="K m \to c" /> をもつ <InlineMath math="\mathcal{M}" /> の対象を、その射と組にして集めたものです。<InlineMath math="c" /> での値は、<InlineMath math="c" /> の「手前」にある <InlineMath math="T" /> の値をすべて集めて貼り合わせたもの、と考えられます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-1 (カン拡張の各点公式)">
                <p><InlineMath math="\mathcal{M}" /> が小圏、<InlineMath math="\mathcal{C}" /> が局所小、<InlineMath math="\mathcal{A}" /> が余完備ならば、左カン拡張は存在し、各対象 <InlineMath math="c" /> で次のコンマ圏上の余極限になる。</p>
                <BlockMath math="(\mathrm{Lan}_K T)(c) = \mathrm{colim}_{(m, f) \in (K \downarrow c)} T m" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>右辺を <InlineMath math="L c" />、余射影を <InlineMath math="\lambda_{(m,f)} \colon T m \to L c" />（<InlineMath math="f \colon K m \to c" />）と書く。<InlineMath math="g \colon c \to c'" /> に対し、<InlineMath math="L g \circ \lambda_{(m,f)} = \lambda_{(m, g f)}" /> で <InlineMath math="L g" /> を定める。余極限の一意性から <InlineMath math="L" /> は関手である。</p>
                <p><InlineMath math="\eta_m = \lambda_{(m, \mathrm{id})}" /> とする。<InlineMath math="u \colon m \to m'" /> は <InlineMath math="(K \downarrow K m')" /> の射 <InlineMath math="(m, K u) \to (m', \mathrm{id})" /> なので、<InlineMath math="L K u \circ \eta_m = \eta_{m'} \circ T u" /> となり、<InlineMath math="\eta" /> は自然である。</p>
                <p><InlineMath math="\alpha \colon T \Rightarrow S K" /> に対し、<InlineMath math="\sigma_c \circ \lambda_{(m,f)} = S f \circ \alpha_m" /> とする。右辺は <InlineMath math="\alpha" /> の自然性から余錐をなすので、<InlineMath math="\sigma_c" /> が定まる。これは <InlineMath math="c" /> について自然で、<InlineMath math="\sigma K \circ \eta = \alpha" /> を満たす。一意性は、<InlineMath math="\lambda_{(m,f)} = L f \circ \eta_m" /> より、次の計算から従う。</p>
                <BlockMath math="\sigma_c \lambda_{(m,f)} = S f\, \sigma_{K m}\, \eta_m = S f\, \alpha_m" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">順序集合の場合には、公式は上限の計算になります。</p>

            <ContentBox type="example" title="Example 9.2-2 (整数から実数への拡張)">
                <p><InlineMath math="K \colon \mathbb{Z} \to \mathbb{R}" /> を順序集合の包含とし、<InlineMath math="\mathcal{A}" /> を完備な順序集合とする。単調写像 <InlineMath math="T" /> について、各点公式は <InlineMath math="(\mathrm{Lan}_K T)(x) = \sup \{ T n \mid n \leq x \}" /> となる。右カン拡張は <InlineMath math="\inf \{ T n \mid n \geq x \}" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="K" /> が充満忠実ならば、左カン拡張は本当の拡張になります。</p>

            <ContentBox type="corollary" title="Corollary 9.2-1 (充満忠実関手に沿う拡張)">
                <p>Theorem 9.2-1 の仮定で <InlineMath math="K" /> が充満忠実ならば、<InlineMath math="\eta \colon T \Rightarrow (\mathrm{Lan}_K T) K" /> は自然同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>充満忠実性より、どの <InlineMath math="f \colon K m' \to K m" /> も、ただ1つの <InlineMath math="u" /> で <InlineMath math="f = K u" /> と書ける。よって <InlineMath math="(m, \mathrm{id})" /> は <InlineMath math="(K \downarrow K m)" /> の終対象である。終対象をもつ圏の上の余極限は、終対象での値 <InlineMath math="T m" /> であり、余射影 <InlineMath math="\eta_m" /> は同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">表現論の誘導表現も、この形の例です。部分群 <InlineMath math="H \subset G" /> を1対象の圏とみると、<InlineMath math="H" /> の表現の <InlineMath math="G" /> への左カン拡張が誘導表現になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">随伴との関係</h2>
            <p className="leading-relaxed">随伴もカン拡張で表せます。</p>

            <ContentBox type="theorem" title="Theorem 9.2-2 (随伴はカン拡張)">
                <p><InlineMath math="F \colon \mathcal{C} \to \mathcal{D}" /> が右随伴 <InlineMath math="G" /> をもち、単位を <InlineMath math="\eta" /> とする。このとき <InlineMath math="(G, \eta)" /> は、<InlineMath math="\mathrm{Id}_{\mathcal{C}}" /> の <InlineMath math="F" /> に沿う左カン拡張である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="S \colon \mathcal{D} \to \mathcal{C}" /> と <InlineMath math="\alpha \colon \mathrm{Id} \Rightarrow S F" /> に対し、余単位 <InlineMath math="\varepsilon" /> を使って <InlineMath math="\sigma = S \varepsilon \circ \alpha G" /> と定める。<InlineMath math="\alpha" /> の自然性と三角恒等式（Theorem 6.1-1）より、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \sigma F \circ \eta &= S \varepsilon F \circ \alpha G F \circ \eta \\ &= S \varepsilon F \circ S F \eta \circ \alpha \\ &= \alpha \end{aligned}" />
                <p>一意性を示す。<InlineMath math="\sigma' F \circ \eta = \alpha" /> ならば、<InlineMath math="\sigma' = \sigma' \circ G \varepsilon \circ \eta G" /> であり、<InlineMath math="\sigma'" /> の自然性で順序を入れ替えると <InlineMath math="S \varepsilon \circ \sigma' F G \circ \eta G = S \varepsilon \circ \alpha G = \sigma" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">このように、基本的な構成の多くが1つの形にまとまります。</p>

            <ContentBox type="remark" title="すべての概念はカン拡張">
                <p>マックレーンは「すべての概念はカン拡張である」と述べました。極限、余極限、随伴に加え、米田の補題も表せます。ホモロジー代数の導来関手は、局所化した圏に沿うカン拡張として定式化されます。前層の圏への米田埋め込みに沿うカン拡張は、単体的集合の幾何学的実現などを与えます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>左カン拡張は、<InlineMath math="T \Rightarrow S K" /> について普遍的な関手である。</li>
                    <li><InlineMath math="\mathcal{A}" /> が余完備ならば、コンマ圏上の余極限で計算できる。</li>
                    <li><InlineMath math="K" /> が充満忠実ならば、カン拡張は <InlineMath math="T" /> を実際に拡張する。</li>
                    <li>極限、余極限、随伴はカン拡張の例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
