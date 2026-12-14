import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_4_1 } from '../figures/Figures';

export default function Normalization() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整域を分数体の中で整閉にする操作を正規化といいます。幾何学では、図形の特異点を和らげる操作にあたります。</p>

            <p className="leading-relaxed">整閉包は定義からは非常に大きくなりうるように見えます。この節では具体例を計算し、整閉包が有限生成加群になる条件を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整閉包の計算</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (正規化)">
                <p>整域 <InlineMath math="A" /> の商体における <InlineMath math="A" /> の整閉包を <InlineMath math="\tilde{A}" /> と書き、<InlineMath math="A" /> の<b>正規化（normalization）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (尖点曲線と結節曲線の正規化)">
                <p>(1) <InlineMath math="A = k[t^2, t^3]" /> では <InlineMath math="t" /> が <InlineMath math="A" /> 上整で、<InlineMath math="k[t]" /> は整閉なので <InlineMath math="\tilde{A} = k[t]" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="A = k[x, y]/(y^2 - x^2 (x + 1))" /> では、<InlineMath math="t = y/x" /> が <InlineMath math="t^2 = x + 1" /> を満たす。<InlineMath math="x = t^2 - 1" />、<InlineMath math="y = t (t^2 - 1)" /> なので <InlineMath math="\tilde{A} = k[t]" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.4-1" caption={<>尖点曲線と結節曲線。どちらの座標環も、正規化は多項式環である</>}>
                <Fig2_4_1 />
            </Figure>

            <p className="leading-relaxed">与えられた環が整閉であることを、定義から直接確かめるのは大変です。大きい整閉な環の中の、不変式環として表すと簡単になります。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (不変式環の整閉性)">
                <p><InlineMath math="B" /> を整閉整域、<InlineMath math="G" /> を <InlineMath math="B" /> の自己同型の有限群とする。このとき、<InlineMath math="B" /> は <InlineMath math="B^G" /> 上整で、<InlineMath math="B^G" /> は整閉整域である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b \in B" /> は <InlineMath math="\displaystyle \prod_{g \in G} (X - g b)" /> の根で、この多項式の係数は <InlineMath math="B^G" /> に入る。よって整である。</p>
                <p className="mt-2"><InlineMath math="B^G" /> の商体の元 <InlineMath math="x" /> が <InlineMath math="B^G" /> 上整なら、<InlineMath math="x" /> は <InlineMath math="B" /> の商体に属し <InlineMath math="B" /> 上整なので <InlineMath math="x \in B" /> である。<InlineMath math="x" /> は商体の中で <InlineMath math="g x = x" /> を満たすので、<InlineMath math="x \in B^G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理で、特異点をもつのに整閉な環の例が得られます。2 次の錐の頂点は特異点ですが、座標環は整閉です。</p>

            <ContentBox type="example" title="Example 2.4-2 (2 次の錐)">
                <p><InlineMath math="k" /> の標数が <InlineMath math="2" /> でないとき、<InlineMath math="k[u, v]^G = k[u^2, u v, v^2]" />（<InlineMath math="G" /> は符号の反転）は整閉である。これは <InlineMath math="k[x, y, z]/(y^2 - x z)" /> と同型で、原点が特異点の曲面である。曲線と違い、曲面では整閉でも特異点をもつことがあります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整閉包の有限性</h2>

            <p className="leading-relaxed">次に有限性です。分離拡大の場合は肯定的な答えが得られます。</p>

            <p className="leading-relaxed">証明の鍵は、体の拡大のトレースが退化しないことです。有限次拡大 <InlineMath math="L/K" /> の元 <InlineMath math="x" /> を掛ける写像の跡を <InlineMath math="\mathrm{Tr}(x)" /> と書きます。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (トレースの非退化性)">
                <p><InlineMath math="L/K" /> を有限次分離拡大とする。双線形形式 <InlineMath math="(x, y) \mapsto \mathrm{Tr}(x y)" /> は非退化である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>原始元定理により <InlineMath math="L = K(\theta)" /> である（有限体の場合は乗法群の生成元を <InlineMath math="\theta" /> とする）。<InlineMath math="K" /> の代数閉包への埋め込みを <InlineMath math="\sigma_1, \ldots, \sigma_n" /> とすると、<InlineMath math="\theta" /> を掛ける写像の固有値は相異なる <InlineMath math="\sigma_i \theta" /> である。<InlineMath math="x = g(\theta)" /> を掛ける写像の固有値は <InlineMath math="g(\sigma_i \theta) = \sigma_i x" /> なので、次が成り立つ。</p>
                <BlockMath math="\mathrm{Tr}(x) = \sum_{i=1}^{n} \sigma_i(x)" />
                <p className="mt-2">埋め込みは相異なる指標なので、デデキントの補題（3-10 体論I の Lemma 5.2-1）により <InlineMath math="\mathrm{Tr} \neq 0" /> である。<InlineMath math="\mathrm{Tr}(z) \neq 0" /> となる <InlineMath math="z" /> をとれば、<InlineMath math="x \neq 0" /> に対して <InlineMath math="y = z/x" /> で <InlineMath math="\mathrm{Tr}(x y) \neq 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非退化性から双対基底がとれ、整閉包が有限生成の加群の中にはさまれます。ネーター環の上では、有限生成加群の部分加群は有限生成なので、結論が得られます。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (整閉包の有限性)">
                <p><InlineMath math="A" /> をネーター整閉整域、<InlineMath math="K" /> をその商体、<InlineMath math="L/K" /> を有限次分離拡大、<InlineMath math="B" /> を <InlineMath math="L" /> における <InlineMath math="A" /> の整閉包とする。このとき <InlineMath math="B" /> は有限生成 <InlineMath math="A" /> 加群で、ネーター環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="L" /> の元は、<InlineMath math="A" /> の元を掛けると整になるので、<InlineMath math="B" /> の元からなる <InlineMath math="K" /> 基底 <InlineMath math="e_1, \ldots, e_n" /> がある。トレース形式に関する双対基底を <InlineMath math="f_1, \ldots, f_n" /> とすると、<InlineMath math="b \in B" /> は次のように書ける。</p>
                <BlockMath math="b = \sum_{i=1}^{n} \mathrm{Tr}(b e_i) f_i" />
                <p className="mt-2"><InlineMath math="b e_i" /> は整で、<InlineMath math="\mathrm{Tr}(b e_i)" /> はその共役の和なので整である。<InlineMath math="K" /> の元で整だから <InlineMath math="A" /> に属する。よって <InlineMath math="B" /> は <InlineMath math="\displaystyle \sum A f_i" /> の部分加群である。<InlineMath math="A" /> はネーター環なので、<InlineMath math="B" /> は有限生成である（3-9 環論 の Theorem 10.4-1）。<InlineMath math="B" /> のイデアルは <InlineMath math="A" /> 部分加群でもあるので、<InlineMath math="B" /> はネーター環である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これにより、数体の整数環が、整数の上で有限個の基底をもつことがわかります。代数的整数論の基本になる事実です。</p>

            <ContentBox type="example" title="Example 2.4-3 (整数環は有限生成)">
                <p><InlineMath math="L" /> を <InlineMath math="n" /> 次代数体、<InlineMath math="\mathcal{O}_L" /> をその整数環とする。定理により <InlineMath math="\mathcal{O}_L" /> は有限生成 <InlineMath math="\mathbb{Z}" /> 加群で、ねじれがないので自由である。<InlineMath math="L" /> の <InlineMath math="\mathbb{Q}" /> 基底を含むので、階数は <InlineMath math="n" /> である。たとえば <InlineMath math="\mathcal{O}_{\mathbb{Q}(\sqrt{5})} = \mathbb{Z} \cdot 1 + \mathbb{Z} \cdot (1 + \sqrt{5})/2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">幾何学では、正規化は特異点を「ほぐす」操作です。その意味を補足します。</p>

            <ContentBox type="remark" title="正規多様体との対応">
                <p>座標環が整閉である代数多様体を正規多様体といいます。正規多様体では、特異点の集合の次元が小さく、曲線の場合は特異点がありません。一般の多様体の座標環を正規化すると、有限な写像で正規多様体が得られます。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、整従属の理論と、素イデアルの対応を調べました。次の章では、イデアルを単純な部品に分解する準素分解を扱います。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正規化は、商体における整閉包である。</li>
                    <li>整閉整域の有限群による不変式環は整閉である。</li>
                    <li>有限次分離拡大のトレース形式は非退化である。</li>
                    <li>ネーター整閉整域の有限次分離拡大での整閉包は、有限生成加群である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
