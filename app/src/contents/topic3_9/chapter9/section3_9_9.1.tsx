import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AscendingChainCondition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                PID で既約分解が存在することを示すとき、主イデアルの増大列がいつか止まるという性質（Lemma 7.3-1）が鍵になりました。この性質を主イデアルに限らずすべてのイデアルについて要請したものが昇鎖条件です。この節では昇鎖条件を定式化し、極大条件との同値性を示したうえで、昇鎖条件を満たす環と満たさない環の例を調べます。この章では、環はすべて可換環とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">昇鎖条件</h2>

            <p className="leading-relaxed">
                イデアルの列が包含関係について増大していくとき、それが有限回で止まるかどうかに注目します。
            </p>

            <ContentBox type="definition" title="Definition 9.1-1 (昇鎖条件（ACC）)">
                <p>環 <InlineMath math="R" /> のイデアルの増大列</p>
                <p className="mt-2 text-center"><InlineMath math="I_1 \subset I_2 \subset I_3 \subset \cdots" /></p>
                <p className="mt-2">が常にある番号 <InlineMath math="n" /> から先で一定になる（<InlineMath math="m \geq n" /> ならば <InlineMath math="I_m = I_n" />）とき、<InlineMath math="R" /> は<b>昇鎖条件</b>（ascending chain condition、ACC）を満たすという。このとき列は<b>停止する</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (停止する列と停止しない列)">
                <p>(1) <InlineMath math="\mathbb{Z}" /> の列 <InlineMath math="(12) \subset (6) \subset (3)" /> は、<InlineMath math="(n) \subset (m)" /> が <InlineMath math="m \mid n" /> と同値であることから増大列である。これを延ばそうとすると、<InlineMath math="(3)" /> を真に含むイデアルは <InlineMath math="3" /> の正の約数 <InlineMath math="1" /> が生成する <InlineMath math="(1) = \mathbb{Z}" /> だけなので、真に増大する部分はたかだか 1 段しか追加できない。一般に <InlineMath math="(a) \subsetneq (b)" />（<InlineMath math="a \neq 0" />）なら <InlineMath math="|b| < |a|" /> なので、<InlineMath math="\mathbb{Z}" /> の真に増大する列は有限で終わる。</p>
                <p className="mt-2">(2) 体 <InlineMath math="k" /> 上の無限変数多項式環 <InlineMath math="R = k[x_1, x_2, \ldots]" /> の列</p>
                <p className="mt-2 text-center"><InlineMath math="(x_1) \subset (x_1, x_2) \subset (x_1, x_2, x_3) \subset \cdots" /></p>
                <p className="mt-2">は停止しない。実際、<InlineMath math="x_1, \ldots, x_n" /> に <InlineMath math="0" /> を代入し、他の変数をそのままにする環準同型 <InlineMath math="R \to R" /> は <InlineMath math="(x_1, \ldots, x_n)" /> を <InlineMath math="0" /> に写すが、<InlineMath math="x_{n+1}" /> は <InlineMath math="x_{n+1} \neq 0" /> に写る。よって <InlineMath math="x_{n+1} \notin (x_1, \ldots, x_n)" /> であり、各段で真に増大する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                昇鎖条件は「列」についての条件ですが、「集合の極大元」についての条件に言い換えることができます。こちらのほうが証明の中では使いやすいことがよくあります。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-1 (昇鎖条件と極大条件)">
                <p>環 <InlineMath math="R" /> について、次は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="R" /> は昇鎖条件を満たす。</p>
                <p className="mt-2">(2) <InlineMath math="R" /> のイデアルからなる空でない集合 <InlineMath math="\Sigma" /> は、包含関係について必ず極大元をもつ（<b>極大条件</b>、maximal condition）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：対偶を示す。空でない集合 <InlineMath math="\Sigma" /> が極大元をもたないとする。<InlineMath math="I_1 \in \Sigma" /> を選ぶ。<InlineMath math="I_n" /> が選べたとすると、<InlineMath math="I_n" /> は極大元でないので <InlineMath math="I_n \subsetneq I_{n+1}" /> となる <InlineMath math="I_{n+1} \in \Sigma" /> が選べる。こうして得られる列 <InlineMath math="I_1 \subsetneq I_2 \subsetneq \cdots" /> は停止しないので、昇鎖条件が成り立たない。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (1)：増大列 <InlineMath math="I_1 \subset I_2 \subset \cdots" /> に対し、<InlineMath math="\Sigma = \{I_1, I_2, \ldots\}" /> の極大元を <InlineMath math="I_n" /> とする。<InlineMath math="m \geq n" /> なら <InlineMath math="I_n \subset I_m" /> と極大性から <InlineMath math="I_m = I_n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                極大条件は具体的な集合に対して、その極大元を見つけることで確かめられます。
            </p>

            <ContentBox type="example" title={<span>Example 9.1-2 (<InlineMath math="\mathbb{Z}" /> の真のイデアルの極大元)</span>}>
                <p><InlineMath math="\mathbb{Z}" /> の <InlineMath math="(0)" /> でも <InlineMath math="\mathbb{Z}" /> でもないイデアル全体を <InlineMath math="\Sigma" /> とする。その元は <InlineMath math="(n)" />（<InlineMath math="n \geq 2" />）と一意に書ける。<InlineMath math="(n) \subset (m)" /> は <InlineMath math="m \mid n" /> と同値なので、<InlineMath math="(n)" /> が <InlineMath math="\Sigma" /> の極大元であることは、<InlineMath math="n" /> の約数 <InlineMath math="m \geq 2" /> が <InlineMath math="n" /> 自身に限ること、すなわち <InlineMath math="n" /> が素数であることと同値である。よって <InlineMath math="\Sigma" /> の極大元は <InlineMath math="(p)" />（<InlineMath math="p" /> は素数）であり、確かに存在する。また、どの <InlineMath math="(n) \in \Sigma" /> も <InlineMath math="n" /> の素因数 <InlineMath math="p" /> について <InlineMath math="(n) \subset (p)" /> となり、ある極大元に含まれる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">昇鎖条件を満たす環と満たさない環</h2>

            <p className="leading-relaxed">
                第 7 章で示したことを言い換えると、PID は昇鎖条件を満たします。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-2 (PID は昇鎖条件を満たす)">
                <p>PID は昇鎖条件を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>PID のイデアルはすべて主イデアルなので、イデアルの増大列は主イデアルの増大列 <InlineMath math="(a_1) \subset (a_2) \subset \cdots" /> である。Lemma 7.3-1 よりこれは停止する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                一方、解析で現れる関数環は、一般に昇鎖条件を満たしません。
            </p>

            <ContentBox type="example" title={<span>Example 9.1-3 (<InlineMath math="C([0, 1])" /> の停止しない列)</span>}>
                <p><InlineMath math="[0, 1]" /> 上の実数値連続関数全体の環 <InlineMath math="C([0, 1])" /> で、<InlineMath math="n \geq 1" /> について</p>
                <p className="mt-2 text-center"><InlineMath math="I_n = \{f \mid [0, 1/n] \text{ 上で } f = 0\}" /></p>
                <p className="mt-2">とおく。<InlineMath math="f, g \in I_n" /> なら <InlineMath math="f - g \in I_n" />、任意の <InlineMath math="h" /> について <InlineMath math="hf \in I_n" /> なので、<InlineMath math="I_n" /> はイデアルである。<InlineMath math="[0, 1/(n+1)] \subset [0, 1/n]" /> なので <InlineMath math="I_n \subset I_{n+1}" /> である。さらに</p>
                <p className="mt-2 text-center"><InlineMath math="f_n(x) = \max\{0,\ x - 1/(n+1)\}" /></p>
                <p className="mt-2">は連続で <InlineMath math="[0, 1/(n+1)]" /> 上で <InlineMath math="0" /> なので <InlineMath math="f_n \in I_{n+1}" /> だが、<InlineMath math="f_n(1/n) = 1/n - 1/(n+1) > 0" /> なので <InlineMath math="f_n \notin I_n" /> である。よって <InlineMath math="I_1 \subsetneq I_2 \subsetneq \cdots" /> は停止せず、<InlineMath math="C([0, 1])" /> は昇鎖条件を満たさない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                包含の向きを逆にした条件も考えられます。こちらは昇鎖条件とはかなり性格が異なります。
            </p>

            <ContentBox type="remark" title="降鎖条件とアルティン環">
                <p>イデアルの減少列 <InlineMath math="I_1 \supset I_2 \supset \cdots" /> が常に停止するという条件を<b>降鎖条件</b>（descending chain condition、DCC）といい、これを満たす環を<b>アルティン環</b>（Artinian ring）といいます。体や <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> のようにイデアルが有限個しかない環はアルティン環です。一方 <InlineMath math="\mathbb{Z}" /> では <InlineMath math="(2) \supsetneq (4) \supsetneq (8) \supsetneq \cdots" /> が停止しないので、<InlineMath math="\mathbb{Z}" /> は昇鎖条件を満たしますが降鎖条件は満たしません。可換環では、アルティン環は必ず昇鎖条件も満たすことが知られています（秋月・ホプキンスの定理）。非可換環のアルティン性は、第 12 章の半単純環で重要な役割を果たします。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>イデアルの増大列が常に停止するという条件を昇鎖条件（ACC）という。</li>
                    <li>昇鎖条件は、イデアルの空でない集合が常に極大元をもつという極大条件と同値である。</li>
                    <li>PID は昇鎖条件を満たすが、無限変数多項式環や <InlineMath math="C([0, 1])" /> は満たさない。</li>
                    <li>減少列についての条件を降鎖条件といい、<InlineMath math="\mathbb{Z}" /> は降鎖条件を満たさない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
