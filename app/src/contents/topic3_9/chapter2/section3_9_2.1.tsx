import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1 } from '../figures/Figures';

export default function IdealDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群論では、正規部分群で割ることで剰余群を作りました。環で同じことをするには、加法部分群であるだけでなく、環の元を掛けても外に出ない部分集合が必要になります。これがイデアルです。この節ではイデアルを定義し、その基本的な性質と、整数環 <InlineMath math="\mathbb{Z}" /> のイデアルの決定を行います。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">左イデアル・右イデアル・両側イデアル</h2>

            <p className="leading-relaxed">
                非可換環では、掛ける向きによって 3 種類のイデアルが区別されます。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 (イデアル)">
                <p>環 <InlineMath math="R" /> の加法部分群 <InlineMath math="I" /> を考える。</p>
                <p className="mt-2">(1) すべての <InlineMath math="r \in R" />、<InlineMath math="a \in I" /> について <InlineMath math="ra \in I" /> となるとき、<InlineMath math="I" /> を<b>左イデアル</b>（left ideal）という。</p>
                <p className="mt-2">(2) すべての <InlineMath math="r \in R" />、<InlineMath math="a \in I" /> について <InlineMath math="ar \in I" /> となるとき、<InlineMath math="I" /> を<b>右イデアル</b>（right ideal）という。</p>
                <p className="mt-2">(3) 左イデアルかつ右イデアルであるものを<b>両側イデアル</b>（two-sided ideal）、または単に<b>イデアル</b>（ideal）という。</p>
                <p className="mt-2">可換環では 3 つの概念は一致する。<InlineMath math="\{0\}" /> と <InlineMath math="R" /> はイデアルであり、<InlineMath math="\{0\}" /> を零イデアルといい <InlineMath math="(0)" /> とも書く。<InlineMath math="I \neq R" /> となるイデアルを<b>真のイデアル</b>（proper ideal）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (イデアルの例)">
                <p>整数 <InlineMath math="n" /> の倍数全体 <InlineMath math="n\mathbb{Z}" /> は <InlineMath math="\mathbb{Z}" /> のイデアルである。加法部分群であり、<InlineMath math="r \in \mathbb{Z}" /> と <InlineMath math="nk \in n\mathbb{Z}" /> の積 <InlineMath math="n(rk)" /> も <InlineMath math="n" /> の倍数だからである。</p>
                <p className="mt-2"><InlineMath math="M_2(\mathbb{R})" /> で第 2 列が <InlineMath math="0" /> である行列全体を <InlineMath math="L" /> とする。左から任意の行列を掛けても第 2 列は <InlineMath math="0" /> のままなので <InlineMath math="L" /> は左イデアルである。しかし</p>
                <BlockMath math="\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}" />
                <p>は <InlineMath math="L" /> に属さないので右イデアルではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                イデアルであることを確かめるには、次の判定法が便利です。加法部分群の判定法（群論）と、積についての条件を組み合わせたものです。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (イデアルの判定法)">
                <p>環 <InlineMath math="R" /> の部分集合 <InlineMath math="I" /> が両側イデアルであるための必要十分条件は、次の 3 つが成り立つことである。</p>
                <p className="mt-2">(1) <InlineMath math="I \neq \emptyset" /></p>
                <p className="mt-2">(2) <InlineMath math="a, b \in I" /> ならば <InlineMath math="a - b \in I" /></p>
                <p className="mt-2">(3) <InlineMath math="a \in I" />、<InlineMath math="r \in R" /> ならば <InlineMath math="ra \in I" /> かつ <InlineMath math="ar \in I" /></p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>イデアルが (1)〜(3) を満たすことは定義から明らかである。逆に (1)、(2) が成り立てば、部分群の判定法より <InlineMath math="I" /> は加法部分群である（<InlineMath math="a \in I" /> をとれば <InlineMath math="0 = a - a \in I" />、<InlineMath math="-b = 0 - b \in I" />、<InlineMath math="a + b = a - (-b) \in I" />）。これと (3) より <InlineMath math="I" /> は両側イデアルである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                判定法を使って、多項式環のイデアルの例を確かめます。
            </p>

            <ContentBox type="example" title="Example 2.1-2 (根をもつ多項式のイデアル)">
                <p><InlineMath math="I = \{f \in \mathbb{R}[x] \mid f(1) = 0\}" /> とする。<InlineMath math="0 \in I" /> である。<InlineMath math="f, g \in I" /> なら <InlineMath math="(f - g)(1) = 0 - 0 = 0" /> で <InlineMath math="f - g \in I" /> であり、任意の <InlineMath math="h \in \mathbb{R}[x]" /> について <InlineMath math="(hf)(1) = h(1) \cdot 0 = 0" /> なので <InlineMath math="hf \in I" /> である。<InlineMath math="\mathbb{R}[x]" /> は可換なので、Proposition 2.1-1 より <InlineMath math="I" /> はイデアルである。一方、<InlineMath math="\{f \mid f(1) = 1\}" /> は <InlineMath math="0" /> を含まないのでイデアルではない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">イデアルの基本性質</h2>

            <p className="leading-relaxed">
                イデアルが単元を 1 つでも含むと、環全体になってしまいます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (単元を含むイデアル)">
                <p>環 <InlineMath math="R" /> の左イデアル <InlineMath math="I" /> が単元 <InlineMath math="u" /> を含めば <InlineMath math="I = R" /> である。特に <InlineMath math="I = R" /> であることと <InlineMath math="1 \in I" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u \in I" /> なら、左イデアルの性質より <InlineMath math="1 = u^{-1}u \in I" /> である。すると任意の <InlineMath math="r \in R" /> について <InlineMath math="r = r \cdot 1 \in I" /> なので <InlineMath math="I = R" /> である。後半は <InlineMath math="1" /> が単元であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この性質から、体のイデアルは極端に少ないことが分かります。
            </p>

            <ContentBox type="example" title="Example 2.1-3 (体のイデアル)">
                <p>体 <InlineMath math="F" /> のイデアル <InlineMath math="I" /> が <InlineMath math="0" /> でない元 <InlineMath math="a" /> を含めば、<InlineMath math="a" /> は単元なので Proposition 2.1-2 より <InlineMath math="I = F" /> である。よって体のイデアルは <InlineMath math="(0)" /> と <InlineMath math="F" /> の 2 つだけである。逆に、<InlineMath math="1 \neq 0" /> を満たす可換環のイデアルが <InlineMath math="(0)" /> と自分自身だけなら、<InlineMath math="a \neq 0" /> について <InlineMath math="aR = R" /> となり <InlineMath math="ab = 1" /> となる <InlineMath math="b" /> があるので、その環は体である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                整数環のイデアルは、すべて 1 つの整数の倍数全体として書けます。証明の鍵は割り算です。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 2.1-3 (<InlineMath math="\mathbb{Z}" /> のイデアル)</span>}>
                <p><InlineMath math="\mathbb{Z}" /> の任意のイデアル <InlineMath math="I" /> は、ある整数 <InlineMath math="n \geq 0" /> を用いて <InlineMath math="I = n\mathbb{Z}" /> と書ける。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I = (0)" /> なら <InlineMath math="n = 0" /> とすればよい。<InlineMath math="I \neq (0)" /> なら、<InlineMath math="a \in I" /> とともに <InlineMath math="-a \in I" /> なので <InlineMath math="I" /> は正の元を含む。その最小のものを <InlineMath math="n" /> とする。<InlineMath math="n\mathbb{Z} \subset I" /> は明らかである。逆に <InlineMath math="a \in I" /> を <InlineMath math="n" /> で割って <InlineMath math="a = qn + r" />、<InlineMath math="0 \leq r < n" /> とすると、<InlineMath math="r = a - qn \in I" /> である。<InlineMath math="n" /> の最小性より <InlineMath math="r = 0" /> となり、<InlineMath math="a \in n\mathbb{Z}" /> である。よって <InlineMath math="I = n\mathbb{Z}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この命題から、2 つの整数を含むイデアルについて次のことが分かります。
            </p>

            <ContentBox type="example" title="Example 2.1-4 (12 と 18 を含むイデアル)">
                <p><InlineMath math="\mathbb{Z}" /> のイデアル <InlineMath math="I" /> が <InlineMath math="12" /> と <InlineMath math="18" /> を含むとする。<InlineMath math="6 = 18 - 12 \in I" /> なので <InlineMath math="6\mathbb{Z} \subset I" /> である。Proposition 2.1-3 より <InlineMath math="I = n\mathbb{Z}" /> と書け、<InlineMath math="n \mid 6" /> なので <InlineMath math="I" /> は <InlineMath math="6\mathbb{Z}, 3\mathbb{Z}, 2\mathbb{Z}, \mathbb{Z}" /> のいずれかである。最小のものは <InlineMath math="6\mathbb{Z}" /> で、<InlineMath math="6 = \gcd(12, 18)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<><InlineMath math="\mathbb{Z}" /> のイデアルの包含関係。<InlineMath math="12" /> と <InlineMath math="18" /> を含むイデアルのうち最小のものが <InlineMath math="6\mathbb{Z}=(12,18)" /> である。</>}>
                <Fig2_1_1 />
            </Figure>

            <p className="leading-relaxed">
                イデアルという名前の由来と、非可換環のイデアルについて補足します。
            </p>

            <ContentBox type="remark" title="イデアルの由来と行列環">
                <p>19 世紀にクンマーは、素因数分解の一意性が成り立たない数の環で一意性を回復するために「理想数」（ideal number）を導入しました。デデキントはこれを数の集合として捉え直し、イデアルの概念を確立しました（§7.2、代数数論）。また、体 <InlineMath math="F" /> 上の行列環 <InlineMath math="M_n(F)" /> は、Example 2.1-1 のように多くの左イデアルをもちますが、両側イデアルは <InlineMath math="(0)" /> と全体しかありません。このような環を単純環といい、第 12 章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>加法部分群で、環の元を左（右）から掛けて閉じるものを左（右）イデアル、両方を満たすものを両側イデアルという。</li>
                    <li>イデアルは「空でない、差で閉じる、環の元との積で閉じる」で判定できる。</li>
                    <li>単元を含むイデアルは環全体であり、体のイデアルは <InlineMath math="(0)" /> と全体だけである。</li>
                    <li><InlineMath math="\mathbb{Z}" /> のイデアルはすべて <InlineMath math="n\mathbb{Z}" />（<InlineMath math="n \geq 0" />）の形である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
