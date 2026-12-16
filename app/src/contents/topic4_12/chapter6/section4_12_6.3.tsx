import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Flatness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">テンソル積が単射も保つ加群を、平坦といいます。平坦な加群とのテンソル積は、完全列を完全列に写します。</p>

            <p className="leading-relaxed">代数幾何では、平坦性は、族の中の図形が急に変化せず、連続的に変わることを表す条件です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">平坦性</h2>

            <ContentBox type="definition" title="Definition 6.3-1 (平坦加群)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> が、任意の単射 <InlineMath math="N' \to N" /> に対して <InlineMath math="N' \otimes M \to N \otimes M" /> が単射となるとき、<b>平坦（flat）</b>であるという。自由加群の直和因子と同型な加群を<b>射影加群（projective module）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (平坦な加群と平坦でない加群)">
                <p>(1) <InlineMath math="A" /> 上の自由加群は、直和と <InlineMath math="\otimes" /> の交換から平坦である。</p>
                <p className="mt-2">(2) <InlineMath math="S^{-1}A" /> は、Theorem 4.4-1 と Corollary 6.2-1 から平坦である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}/2" /> は <InlineMath math="\mathbb{Z}" /> 上平坦でない（前節の例）。</p>
            </ContentBox>

            <p className="leading-relaxed">まず、平坦な加群がたくさんあることを確かめます。自由加群は明らかに平坦で、その直和因子である射影加群も平坦です。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (射影なら平坦)">
                <p>射影 <InlineMath math="A" /> 加群は平坦である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F = P \oplus Q" /> が自由なら、<InlineMath math="N' \otimes F \to N \otimes F" /> は単射で、直和に分かれる。その <InlineMath math="P" /> 成分も単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定義どおりには、すべての単射について調べなければなりません。実は、イデアルの包含という特別な単射だけで判定できます。証明では、双対をとる道具として <InlineMath math="\mathbb{Q}/\mathbb{Z}" /> を使います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イデアルによる判定</h2>

            <ContentBox type="lemma" title="Lemma 6.3-1 (ベールの判定法)">
                <p><InlineMath math="E" /> を <InlineMath math="A" /> 加群とする。任意のイデアル <InlineMath math="I" /> と準同型 <InlineMath math="I \to E" /> が <InlineMath math="A \to E" /> に延長できるならば、任意の単射 <InlineMath math="N' \to N" /> と準同型 <InlineMath math="N' \to E" /> は <InlineMath math="N" /> 全体に延長できる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="N' \subset N" /> として、<InlineMath math="f : N' \to E" /> の延長のうち極大なもの <InlineMath math="g : C \to E" /> をツォルンの補題でとる。<InlineMath math="x \in N \setminus C" /> があれば、<InlineMath math="I = \{ a \in A \mid a x \in C \}" /> から <InlineMath math="a \mapsto g(a x)" /> は <InlineMath math="A" /> に延長でき、<InlineMath math="h(1) = e" /> とする。<InlineMath math="c + a x \mapsto g(c) + a e" /> は定まり、<InlineMath math="g" /> の延長になって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\mathbb{Z}" /> 上では、<InlineMath math="\mathbb{Q}/\mathbb{Z}" /> はこの条件を満たします（<InlineMath math="I = n \mathbb{Z}" /> の写像は、値を <InlineMath math="n" /> で割れるからです）。</p>

            <p className="leading-relaxed">また、<InlineMath math="0" /> でないアーベル群の元は、<InlineMath math="\mathbb{Q}/\mathbb{Z}" /> への準同型で <InlineMath math="0" /> でない値をもちます。そのため、双対をとると単射と全射が入れ替わり、情報が失われません。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (平坦性のイデアル判定)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> が平坦であることは、任意の有限生成イデアル <InlineMath math="I" /> に対して <InlineMath math="I \otimes M \to M" /> が単射であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は定義による。十分性を示す。<InlineMath math="I" /> が一般のイデアルでも、<InlineMath math="I \otimes M" /> の元は有限生成イデアル <InlineMath math="I_0" /> の <InlineMath math="I_0 \otimes M" /> から来るので、単射性はすべてのイデアルで成り立つ。<InlineMath math="M^{\vee} = \mathrm{Hom}_{\mathbb{Z}}(M, \mathbb{Q}/\mathbb{Z})" /> とする。<InlineMath math="\mathrm{Hom}_{\mathbb{Z}}(N \otimes M, \mathbb{Q}/\mathbb{Z}) \cong \mathrm{Hom}_A(N, M^{\vee})" /> である。<InlineMath math="I \otimes M \to M" /> の単射性と <InlineMath math="\mathbb{Q}/\mathbb{Z}" /> の性質から、<InlineMath math="\mathrm{Hom}_A(A, M^{\vee}) \to \mathrm{Hom}_A(I, M^{\vee})" /> は全射である。Lemma 6.3-1 により、<InlineMath math="N' \to N" /> が単射なら <InlineMath math="\mathrm{Hom}_A(N, M^{\vee}) \to \mathrm{Hom}_A(N', M^{\vee})" /> は全射である。よって <InlineMath math="N' \otimes M \to N \otimes M" /> の双対が全射で、もとの写像は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単項イデアル整域では、調べるイデアルが単項なので、条件は「ねじれがない」という簡単なものになります。</p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (単項イデアル整域の場合)">
                <p>単項イデアル整域 <InlineMath math="A" /> 上の加群 <InlineMath math="M" /> が平坦であることは、ねじれがないことと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(a) \otimes M \cong M" /> で、写像 <InlineMath math="(a) \otimes M \to M" /> は <InlineMath math="m \mapsto a m" /> に対応する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法を使うと、平坦だが射影でない加群の例がすぐに作れます。<InlineMath math="\mathbb{Q}" /> は整数環の上で平坦ですが射影でありません。</p>

            <ContentBox type="example" title="Example 6.3-2 (平坦だが射影でない)">
                <p><InlineMath math="\mathbb{Q}" /> はねじれがないので <InlineMath math="\mathbb{Z}" /> 上平坦である。自由アーベル群の <InlineMath math="0" /> でない元は何回でも割れないが、<InlineMath math="\mathbb{Q}" /> の元は任意の整数で割れるので、直和因子にならず、射影でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所環の上の有限生成平坦加群</h2>

            <p className="leading-relaxed">では、平坦な加群はどのくらい自由に近いでしょうか。ネーター局所環の上の有限生成加群では、完全に一致します。中山の補題が鍵です。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (局所環上の平坦性)">
                <p><InlineMath math="(A, \mathfrak{m}, k)" /> をネーター局所環、<InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群とする。<InlineMath math="M" /> が平坦ならば、<InlineMath math="M" /> は自由である。特に、有限生成射影加群は自由である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最小の生成系により <InlineMath math="0 \to K \to A^n \to M \to 0" /> をとると、<InlineMath math="K \subset \mathfrak{m} A^n" /> である（Theorem 4.3-2）。<InlineMath math="x \in K" /> をとると、<InlineMath math="x" /> は <InlineMath math="\mathfrak{m} \otimes A^n" /> の元 <InlineMath math="y" /> の像である。<InlineMath math="y" /> の像 <InlineMath math="z \in \mathfrak{m} \otimes M" /> は、<InlineMath math="M" /> では <InlineMath math="0" /> に写るので、平坦性により <InlineMath math="z = 0" /> である。右完全性により <InlineMath math="y" /> は <InlineMath math="\mathfrak{m} \otimes K" /> から来るので、<InlineMath math="x \in \mathfrak{m} K" /> である。よって <InlineMath math="K = \mathfrak{m} K" /> で、中山の補題により <InlineMath math="K = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">局所環でない場合には、自由とは限りません。非局所的な環では、平坦性は局所的に調べます。</p>

            <ContentBox type="remark" title="局所自由と平坦">
                <p>ネーター環の上の有限生成加群では、平坦であることは、各素イデアルでの局所化が自由であることと同値です。これは、幾何学のベクトル束にあたります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、平坦性を定義し、イデアルによる判定法を得ました。次の節では、さらに強い忠実平坦性を扱います。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平坦性は、テンソル積が単射を保つ性質で、自由加群、射影加群、局所化は平坦である。</li>
                    <li>有限生成イデアルに対する単射性で判定できる。</li>
                    <li>単項イデアル整域では、平坦はねじれ無しと同値である。</li>
                    <li>ネーター局所環上の有限生成平坦加群は自由である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
