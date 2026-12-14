import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function DedekindDomains() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed"><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> では、<InlineMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> と、2 通りに分解できてしまいます。数体の整数環では、元の素因数分解は一般に成り立ちません。</p>

            <p className="leading-relaxed">しかし、元の代わりにイデアルを考えると、素イデアル分解は一意に成り立ちます。このような環がデデキント環です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">デデキント環</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (デデキント環)">
                <p>体でない整域 <InlineMath math="A" /> がネーター環で整閉であり、<InlineMath math="0" /> でない素イデアルがすべて極大であるとき、<InlineMath math="A" /> を<b>デデキント環</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (デデキント環の例)">
                <p>(1) 体でない単項イデアル整域はデデキント環である。<InlineMath math="\mathbb{Z}" />、<InlineMath math="k[x]" />、<InlineMath math="\mathbb{Z}[i]" /> がそうである。</p>
                <p className="mt-2">(2) <InlineMath math="k[x, y]" /> はデデキント環でない。素イデアル <InlineMath math="(x)" /> が極大でない。</p>
            </ContentBox>

            <p className="leading-relaxed">デデキント環は、局所的に見れば DVR です。全体では分解が一意でなくても、素イデアル 1 つごとに見れば、素元 1 つの冪だけになります。</p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (局所化による特徴づけ)">
                <p>体でないネーター整域 <InlineMath math="A" /> がデデキント環であることは、すべての <InlineMath math="0" /> でない素イデアル <InlineMath math="\mathfrak{p}" /> で <InlineMath math="A_{\mathfrak{p}}" /> が DVR であることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>必要性：<InlineMath math="A_{\mathfrak{p}}" /> は整閉で（Theorem 4.4-3）、<InlineMath math="0" /> でない素イデアルは <InlineMath math="\mathfrak{p} A_{\mathfrak{p}}" /> だけなので、Theorem 5.2-1 により DVR である。</p>
                <p className="mt-2">十分性：整閉性は Theorem 4.4-3 による。<InlineMath math="0 \neq \mathfrak{p} \subset \mathfrak{m}" /> なら、DVR である <InlineMath math="A_{\mathfrak{m}}" /> の <InlineMath math="0" /> でない素イデアルは 1 つなので <InlineMath math="\mathfrak{p} = \mathfrak{m}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この特徴づけと局所大域原理を組み合わせると、イデアルの分解が示せます。各素イデアルで何回割れるかを調べれば、イデアルが復元できるのです。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (素イデアル分解の一意性)">
                <p>デデキント環 <InlineMath math="A" /> の <InlineMath math="0" /> でないイデアル <InlineMath math="I \neq A" /> は、素イデアルの積として一意に書ける。</p>
                <BlockMath math="I = \mathfrak{p}_1^{n_1} \mathfrak{p}_2^{n_2} \cdots \mathfrak{p}_r^{n_r}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> を含む素イデアルは極大で、<InlineMath math="I" /> 上の極小素イデアルは有限個なので（Theorem 1.1-2）、<InlineMath math="\mathfrak{p}_1, \ldots, \mathfrak{p}_r" /> に限る。<InlineMath math="A_{\mathfrak{p}_i}" /> は DVR なので <InlineMath math="I A_{\mathfrak{p}_i} = \mathfrak{p}_i^{n_i} A_{\mathfrak{p}_i}" /> となる。<InlineMath math="\displaystyle J = \prod \mathfrak{p}_j^{n_j}" /> とおくと、<InlineMath math="\mathfrak{p}_i" /> では他の因子が単位イデアルになり <InlineMath math="J_{\mathfrak{p}_i} = I_{\mathfrak{p}_i}" /> である。他の極大イデアルでは両方とも全体なので、Corollary 4.4-2 により <InlineMath math="I = J" /> である。一意性は、局所化すると指数が <InlineMath math="\mathfrak{p}_i^{n_i} A_{\mathfrak{p}_i}" /> から定まることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">元の分解が一意でなかった数が、イデアルに直すとどうなるかを見ます。典型例は、2 次体の整数環です。</p>

            <ContentBox type="example" title="Example 5.3-2 (イデアル分解の例)">
                <p><InlineMath math="A = \mathbb{Z}[\sqrt{-5}]" /> では <InlineMath math="6 = 2 \cdot 3 = (1 + \sqrt{-5})(1 - \sqrt{-5})" /> と 2 通りに分解できる。<InlineMath math="\mathfrak{p} = (2, 1 + \sqrt{-5})" />、<InlineMath math="\mathfrak{q} = (3, 1 + \sqrt{-5})" />、<InlineMath math="\mathfrak{q}' = (3, 1 - \sqrt{-5})" /> とすると、次の分解が得られる。</p>
                <BlockMath math="(6) = \mathfrak{p}^2 \mathfrak{q} \mathfrak{q}'" />
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<><InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> でのイデアル <InlineMath math="(6)" /> の分解</>}>
                <Fig5_3_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分数イデアルと類群</h2>

            <p className="leading-relaxed">分解を群の言葉で整理するために、逆元をもてるようにします。整数に対して有理数を考えるように、分母を許したイデアルを考えます。</p>

            <ContentBox type="definition" title="Definition 5.3-2 (分数イデアル)">
                <p>整域 <InlineMath math="A" /> の商体を <InlineMath math="K" /> とする。<InlineMath math="K" /> の <InlineMath math="0" /> でない <InlineMath math="A" /> 部分加群 <InlineMath math="I" /> で、ある <InlineMath math="d \neq 0" /> で <InlineMath math="d I \subset A" /> となるものを<b>分数イデアル</b>という。<InlineMath math="I^{-1} = \{ x \in K \mid x I \subset A \}" /> とおく。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-3 (分数イデアル)">
                <p><InlineMath math="\mathbb{Z}" /> の分数イデアルは <InlineMath math="(3/4) \mathbb{Z}" /> のような形で、逆は <InlineMath math="(4/3) \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">デデキント環では、分数イデアルはすべて可逆です。そのため全体が群になり、素イデアルを基底とする自由アーベル群になります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (分数イデアル群)">
                <p>デデキント環 <InlineMath math="A" /> の分数イデアルの全体は、積を演算とするアーベル群で、単位元は <InlineMath math="A" />、<InlineMath math="I" /> の逆元は <InlineMath math="I^{-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I" /> は有限生成である。素イデアル <InlineMath math="\mathfrak{p}" /> で、<InlineMath math="A_{\mathfrak{p}}" /> は DVR なので <InlineMath math="I_{\mathfrak{p}} = \pi^n A_{\mathfrak{p}}" /> となる。<InlineMath math="I" /> が有限生成なので、<InlineMath math="(I^{-1})_{\mathfrak{p}} = (I_{\mathfrak{p}})^{-1} = \pi^{-n} A_{\mathfrak{p}}" /> である。よって <InlineMath math="(I I^{-1})_{\mathfrak{p}} = A_{\mathfrak{p}}" /> で、局所大域原理により <InlineMath math="I I^{-1} = A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">単項分数イデアルは、元の世界から来るものです。それ以外のイデアルがどれだけあるかを測る群が、類群です。類群が自明なことは、元の素因数分解が成り立つことにあたります。</p>

            <ContentBox type="definition" title="Definition 5.3-3 (イデアル類群)">
                <p>分数イデアルの群を、単項分数イデアル <InlineMath math="x A" />（<InlineMath math="x \in K^{\times}" />）のなす部分群で割った群を<b>イデアル類群</b>といい、<InlineMath math="\mathrm{Cl}(A)" /> と書く。その位数が有限のとき、類数という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-4 (類群の非自明性)">
                <p>単項イデアル整域では <InlineMath math="\mathrm{Cl}(A) = 1" /> である。一方 <InlineMath math="\mathbb{Z}[\sqrt{-5}]" /> の <InlineMath math="\mathfrak{p} = (2, 1 + \sqrt{-5})" /> は単項でない。<InlineMath math="a^2 + 5 b^2 = 2" /> の整数解がないからである。<InlineMath math="\mathfrak{p}^2 = (2)" /> なので、<InlineMath math="\mathfrak{p}" /> の類の位数は <InlineMath math="2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">整閉包と曲線</h2>

            <p className="leading-relaxed">では、デデキント環はどのくらいあるでしょうか。デデキント環の整閉包をとるという操作で、たくさん作れます。整数環や体上の多項式環のような PID から出発できます。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (整閉包はデデキント環)">
                <p><InlineMath math="A" /> をデデキント環、<InlineMath math="K" /> をその商体、<InlineMath math="L/K" /> を有限次分離拡大、<InlineMath math="B" /> を整閉包とすると、<InlineMath math="B" /> はデデキント環である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="B" /> はネーター環である（Theorem 2.4-2）。<InlineMath math="L" /> の元が <InlineMath math="B" /> 上整なら、推移性により <InlineMath math="A" /> 上整なので <InlineMath math="B" /> に入り、<InlineMath math="B" /> は整閉である。<InlineMath math="\mathfrak{q} \neq 0" /> を素イデアルとする。<InlineMath math="0 \neq b \in \mathfrak{q}" /> の整の関係式の定数項を最小次数でとると、<InlineMath math="\mathfrak{q} \cap A \neq 0" /> なので極大である。よって Theorem 2.3-1 により <InlineMath math="\mathfrak{q}" /> は極大である。<InlineMath math="B" /> は <InlineMath math="A" /> 上整で <InlineMath math="A" /> は体でないので、<InlineMath math="B" /> も体でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理から、数体の整数環と、非特異な曲線の座標環が、同じ理論で扱えます。</p>

            <ContentBox type="example" title="Example 5.3-5 (数体と曲線)">
                <p>(1) 代数体 <InlineMath math="L" /> の整数環 <InlineMath math="\mathcal{O}_L" /> はデデキント環である。</p>
                <p className="mt-2">(2) 標数が <InlineMath math="2" /> でない体 <InlineMath math="k" /> で、<InlineMath math="A = k[x, y]/(y^2 - x^3 + x)" /> はデデキント環である。<InlineMath math="a + b y" />（<InlineMath math="a, b \in k(x)" />）が整なら <InlineMath math="2 a" /> と <InlineMath math="a^2 - b^2 (x^3 - x)" /> が <InlineMath math="k[x]" /> に入り、<InlineMath math="x^3 - x" /> が平方因子をもたないので <InlineMath math="a, b \in k[x]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">デデキント環のイデアル分解は、代数的整数論の基本定理です。この共通性がもつ意味を補足します。</p>

            <ContentBox type="remark" title="数論と幾何の統一">
                <p>素数と曲線の点は、デデキント環の素イデアルとして同じように扱えます。類群の有限性は数論の重要な定理ですが、曲線の座標環の類群は一般に無限です。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、付値環、DVR、デデキント環を調べました。次の章では視点を加群に移し、テンソル積と平坦性を扱います。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>デデキント環は、ネーターな整閉整域で <InlineMath math="0" /> でない素イデアルが極大のものである。</li>
                    <li><InlineMath math="0" /> でないイデアルは素イデアルの積に一意に分解する。</li>
                    <li>分数イデアルは群をなし、単項なものによる剰余群がイデアル類群である。</li>
                    <li>有限次分離拡大の整閉包はデデキント環である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
