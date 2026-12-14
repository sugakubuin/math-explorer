import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig7_1_1 } from '../figures/Figures';

export default function AdicTopology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">実数は、有理数の列の極限を付け加えて作りました。その出発点は、2 つの数が「近い」という概念です。環でも「近い」という概念を入れると、同じことができます。</p>

            <p className="leading-relaxed">イデアル <InlineMath math="I" /> の高い冪に入る元を、<InlineMath math="0" /> に近い元と考えます。整数で素数 <InlineMath math="p" /> の冪を使えば、<InlineMath math="p" /> の高い冪で割り切れる数ほど <InlineMath math="0" /> に近い、という見方になります。以下、<InlineMath math="A" /> は可換環、<InlineMath math="I" /> はそのイデアルです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フィルトレーション</h2>

            <ContentBox type="definition" title="Definition 7.1-1 (フィルトレーション)">
                <p><InlineMath math="A" /> 加群 <InlineMath math="M" /> の部分加群の列 <InlineMath math="M = M_0 \supset M_1 \supset M_2 \supset \cdots" /> が <InlineMath math="I M_n \subset M_{n+1}" /> を満たすとき、<b><InlineMath math="I" /> フィルトレーション</b>という。さらに、ある <InlineMath math="n_0" /> から <InlineMath math="I M_n = M_{n+1}" />（<InlineMath math="n \geq n_0" />）となるとき、<b>安定</b>という。<InlineMath math="M_n = I^n M" /> を <b><InlineMath math="I" /> 進フィルトレーション</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (p進フィルトレーション)">
                <p><InlineMath math="A = \mathbb{Z}" />、<InlineMath math="I = (p)" /> とすると、<InlineMath math="\mathbb{Z} \supset p \mathbb{Z} \supset p^2 \mathbb{Z} \supset \cdots" /> は安定な <InlineMath math="I" /> 進フィルトレーションである。<InlineMath math="x - y \in p^n \mathbb{Z}" /> の <InlineMath math="n" /> が大きいほど、<InlineMath math="x" /> と <InlineMath math="y" /> は近い。</p>
            </ContentBox>

            <p className="leading-relaxed">加群の部分加群が次々に小さくなる列をフィルトレーションといいます。これを <InlineMath math="0" /> の近傍の列とみなすと、位相が定まります。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (I進位相)">
                <p><InlineMath math="M" /> の部分集合 <InlineMath math="x + I^n M" /> の全体を開基とする位相を、<b><InlineMath math="I" /> 進位相</b>という。<InlineMath math="M" /> の列 <InlineMath math="(x_n)" /> が<b>コーシー列</b>であるとは、任意の <InlineMath math="N" /> に対して、ある番号から <InlineMath math="x_n - x_m \in I^N M" /> となることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-2 (整数環のコーシー列)">
                <p><InlineMath math="\mathbb{Z}" /> の <InlineMath math="3" /> 進位相で、<InlineMath math="x_n = 1 + 3 + 3^2 + \cdots + 3^{n-1}" /> はコーシー列である。<InlineMath math="2 x_n = 3^n - 1" /> なので、<InlineMath math="x_n" /> は <InlineMath math="-1/2" /> に近づく。<InlineMath math="-1/2" /> は整数でないので、<InlineMath math="\mathbb{Z}" /> の中には極限がない。</p>
            </ContentBox>

            <Figure label="Figure 7.1-1" caption={<><InlineMath math="3" /> 進位相での剰余類の入れ子。同じ小さい円に入る整数ほど近い</>}>
                <Fig7_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離性と同値な位相</h2>

            <p className="leading-relaxed">位相が定まっても、極限が 1 つに定まるとは限りません。異なる点を区別できる必要があります。そのための条件は、すべての冪に共通する元が <InlineMath math="0" /> だけ、というものです。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (分離性の条件)">
                <p><InlineMath math="M" /> の <InlineMath math="I" /> 進位相がハウスドルフ（分離的）であることは、次と同値である。</p>
                <BlockMath math="\bigcap_{n \geq 0} I^n M = 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x \neq 0" /> が <InlineMath math="\displaystyle \bigcap I^n M" /> に入れば、<InlineMath math="x" /> の任意の近傍は <InlineMath math="0" /> の任意の近傍と交わる。逆に共通部分が <InlineMath math="0" /> なら、<InlineMath math="x \neq y" /> に対して <InlineMath math="x - y \notin I^n M" /> となる <InlineMath math="n" /> があり、<InlineMath math="x + I^n M" /> と <InlineMath math="y + I^n M" /> は交わらない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この条件は、いつも満たされるわけではありません。分離的でない例を見ます。</p>

            <ContentBox type="example" title="Example 7.1-3 (分離的でない例)">
                <p><InlineMath math="A = k \times k" />、<InlineMath math="I = (e)" />（<InlineMath math="e = (1, 0)" />）とすると <InlineMath math="I^n = I" /> なので、<InlineMath math="\displaystyle \bigcap I^n = I \neq 0" /> である。このとき <InlineMath math="I" /> 進位相は分離的でない。</p>
            </ContentBox>

            <p className="leading-relaxed">同じ位相を定めるフィルトレーションは、いくつもあります。ある段から先で、次の段が <InlineMath math="I" /> を掛けるだけで得られる安定な <InlineMath math="I" /> フィルトレーションは、どれも <InlineMath math="I" /> 進位相と同じ位相を定めます。</p>

            <ContentBox type="proposition" title="Proposition 7.1-2 (安定なフィルトレーションの位相)">
                <p><InlineMath math="(M_n)" /> が安定な <InlineMath math="I" /> フィルトレーションならば、ある <InlineMath math="c" /> があって次が成り立つ。</p>
                <BlockMath math="I^{n + c} M \subset M_n \subset I^{n - c} M \quad (n \geq c)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I^n M \subset M_n" /> は <InlineMath math="I M_k \subset M_{k+1}" /> から出る。<InlineMath math="c = n_0" /> とすると、<InlineMath math="n \geq c" /> で <InlineMath math="M_n = I^{n - c} M_c \subset I^{n - c} M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この性質は、後で部分加群の位相を調べるのに使います。位相を距離として理解する見方も紹介します。</p>

            <ContentBox type="remark" title="距離としての解釈">
                <p><InlineMath math="\displaystyle \bigcap I^n M = 0" /> のとき、<InlineMath math="x - y" /> が入る最大の <InlineMath math="n" /> を <InlineMath math="v" /> として <InlineMath math="d(x, y) = 2^{-v}" /> とおくと距離になり、位相は <InlineMath math="I" /> 進位相に一致します。さらに <InlineMath math="d(x, z) \leq \max(d(x, y), d(y, z))" /> という強い三角不等式が成り立ちます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、イデアルの冪で位相を定め、分離性を調べました。次の節では、この位相で環を完備化します。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="I" /> フィルトレーションは <InlineMath math="I M_n \subset M_{n+1}" /> を満たす部分加群の列である。</li>
                    <li><InlineMath math="I" /> 進位相が分離的であることは、<InlineMath math="\displaystyle \bigcap I^n M = 0" /> と同値である。</li>
                    <li>安定な <InlineMath math="I" /> フィルトレーションは、<InlineMath math="I" /> 進位相と同じ位相を定める。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
