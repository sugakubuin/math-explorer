import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LocalRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">素イデアルで局所化すると、極大イデアルがただ 1 つの環になりました。このような環を局所環といいます。</p>

            <p className="leading-relaxed">局所環の利点は、加群の生成元を、剰余体の上の線形代数で調べられることです。その鍵が中山の補題です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">局所環</h2>

            <p className="leading-relaxed">局所環の定義と、非単元がイデアルをなすという特徴づけは、環論で扱いました（3-9 環論 の Definition 3.3-2、3-9 環論 の Proposition 3.3-1）。極大イデアルを <InlineMath math="\mathfrak{m}" />、剰余体 <InlineMath math="A/\mathfrak{m}" /> を <InlineMath math="k" /> とするとき、局所環を <InlineMath math="(A, \mathfrak{m}, k)" /> と書きます。</p>

            <ContentBox type="example" title="Example 4.3-1 (局所環の例)">
                <p>(1) <InlineMath math="\mathbb{Z}_{(p)}" /> は局所環で、剰余体は <InlineMath math="\mathbb{F}_p" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="k[[x]]" /> は、定数項が <InlineMath math="0" /> でない級数が単元なので局所環で、<InlineMath math="\mathfrak{m} = (x)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="k[x]/(x^n)" /> はアルティン局所環である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中山の補題</h2>

            <p className="leading-relaxed">次の定理は、局所環の上の加群を調べる基本の道具です。<InlineMath math="\mathfrak{m}" /> を掛けても変わらない有限生成加群は、<InlineMath math="0" /> しかありません。証明は、第2章の行列式の方法を使います。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (中山の補題)">
                <p><InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群、<InlineMath math="I" /> をすべての極大イデアルに含まれるイデアルとする。このとき次が成り立つ。</p>
                <BlockMath math="I M = M \Rightarrow M = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>恒等写像に Lemma 2.1-1 を使うと、<InlineMath math="(1 + a_1 + \cdots + a_n) M = 0" />（<InlineMath math="a_i \in I" />）となる。<InlineMath math="1 + a_1 + \cdots + a_n" /> はどの極大イデアルにも入らないので単元である。よって <InlineMath math="M = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、生成元についての条件として使うと、便利な形になります。<InlineMath math="\mathfrak{m} M" /> を法として生成していれば、実際に生成しているのです。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (剰余による生成の判定)">
                <p><InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群、<InlineMath math="N" /> をその部分加群、<InlineMath math="I" /> を定理の条件を満たすイデアルとする。<InlineMath math="M = N + I M" /> ならば、<InlineMath math="M = N" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="M/N" /> は有限生成で、<InlineMath math="I (M/N) = M/N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="M / \mathfrak{m} M" /> は体 <InlineMath math="k" /> の上のベクトル空間なので、基底と次元があります。そこから、生成元の最小個数がわかります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (最小生成系)">
                <p><InlineMath math="(A, \mathfrak{m}, k)" /> を局所環、<InlineMath math="M" /> を有限生成 <InlineMath math="A" /> 加群とする。<InlineMath math="m_1, \ldots, m_n \in M" /> が <InlineMath math="M" /> を生成することと、その像が <InlineMath math="k" /> ベクトル空間 <InlineMath math="M/\mathfrak{m}M" /> を生成することは同値である。特に最小の生成元の個数は <InlineMath math="\dim_k M/\mathfrak{m}M" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性は明らかである。像が生成するなら、<InlineMath math="\displaystyle N = \sum A m_i" /> とおくと <InlineMath math="M = N + \mathfrak{m}M" /> なので、<InlineMath math="M = N" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の有限生成という仮定は外せません。分数体のような大きな加群では、結論が成り立たないからです。</p>

            <ContentBox type="example" title="Example 4.3-2 (有限生成でない場合)">
                <p><InlineMath math="A = \mathbb{Z}_{(p)}" />、<InlineMath math="M = \mathbb{Q}" /> とすると、<InlineMath math="p M = M" /> だが <InlineMath math="M \neq 0" /> である。<InlineMath math="\mathbb{Q}" /> は有限生成 <InlineMath math="A" /> 加群でないので、定理と矛盾しない。</p>
            </ContentBox>

            <p className="leading-relaxed">中山の補題により、局所環の加群の問題は、有限次元ベクトル空間の問題に大きく近づきます。特に <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> は重要な空間です。</p>

            <ContentBox type="remark" title="余接空間">
                <p>局所環の <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" /> は余接空間にあたります。ネーター局所環では、<InlineMath math="\mathfrak{m}" /> の生成元の最小個数は <InlineMath math="\dim_k \mathfrak{m}/\mathfrak{m}^2" /> です。第8章の正則局所環で、この数と次元を比べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、中山の補題と、その応用を学びました。次の節では、局所的な情報から全体の性質を導く原理を示します。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所環は、非単元の全体がイデアルをなす環である。</li>
                    <li>中山の補題：有限生成加群が <InlineMath math="I M = M" />（<InlineMath math="I" /> はすべての極大イデアルに含まれる）なら <InlineMath math="M = 0" />。</li>
                    <li>局所環上の最小生成系の個数は <InlineMath math="\dim_k M/\mathfrak{m}M" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
