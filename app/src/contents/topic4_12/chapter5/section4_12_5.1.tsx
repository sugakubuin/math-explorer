import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ValuationRings() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">整数の世界では、素数 <InlineMath math="p" /> で何回割れるかを数えることで、数の性質を調べられました。分母に <InlineMath math="p" /> が現れるかどうかは、この回数が負かどうかで分かります。</p>

            <p className="leading-relaxed">この「割れる回数」を一般化したものが付値で、回数が <InlineMath math="0" /> 以上の元を集めた環が付値環です。付値環は、体の中の環のうち、大小の比較がいつでもできる特別な環です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">付値環</h2>

            <ContentBox type="definition" title="Definition 5.1-1 (付値環)">
                <p>整域 <InlineMath math="V" /> の商体を <InlineMath math="K" /> とする。<InlineMath math="0" /> でない任意の <InlineMath math="x \in K" /> について、<InlineMath math="x \in V" /> または <InlineMath math="x^{-1} \in V" /> となるとき、<InlineMath math="V" /> を <InlineMath math="K" /> の<b>付値環（valuation ring）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (付値環の例)">
                <p>(1) <InlineMath math="\mathbb{Z}_{(p)}" /> は <InlineMath math="\mathbb{Q}" /> の付値環である。既約分数 <InlineMath math="a/b" /> は、<InlineMath math="p \nmid b" /> か <InlineMath math="p \nmid a" /> のどちらかを満たす。</p>
                <p className="mt-2">(2) <InlineMath math="k[[x]]" /> は <InlineMath math="k((x))" /> の付値環である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Z}" /> は付値環でない。<InlineMath math="2/3" /> も <InlineMath math="3/2" /> も整数でない。</p>
            </ContentBox>

            <p className="leading-relaxed">付値環の定義は、<InlineMath math="0" /> でない元かその逆元の少なくとも一方が入る、という簡単なものです。それだけから、強い性質がいくつも従います。</p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (付値環の性質)">
                <p><InlineMath math="V" /> を付値環とする。</p>
                <p className="mt-2">(1) <InlineMath math="V" /> のイデアルは包含関係で全順序である。</p>
                <p className="mt-2">(2) <InlineMath math="V" /> は局所環である。</p>
                <p className="mt-2">(3) <InlineMath math="V" /> は整閉である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="I \not\subset J" /> とし、<InlineMath math="a \in I \setminus J" /> をとる。<InlineMath math="b \in J" /> が <InlineMath math="0" /> でなければ、<InlineMath math="a/b \in V" /> なら <InlineMath math="a \in J" /> となるので、<InlineMath math="b/a \in V" /> である。よって <InlineMath math="b \in I" /> で、<InlineMath math="J \subset I" /> である。</p>
                <p className="mt-2">(2) 全順序なので、極大イデアルは 1 つしかない。</p>
                <p className="mt-2">(3) <InlineMath math="x \in K" /> が整で <InlineMath math="x \notin V" /> とする。<InlineMath math="x^{-1} \in V" /> で、<InlineMath math="x^n + a_1 x^{n-1} + \cdots + a_n = 0" /> を <InlineMath math="x^{n-1}" /> で割ると、<InlineMath math="x = -(a_1 + a_2 x^{-1} + \cdots + a_n x^{-(n-1)})" /> は <InlineMath math="V" /> に属して矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定義は環の言葉でしたが、付値環は、付値という関数を使って表すこともできます。元の「割れる度合い」を、順序をもつ群の値として記録します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">付値と値群</h2>

            <ContentBox type="definition" title="Definition 5.1-2 (付値)">
                <p>体 <InlineMath math="K" /> の<b>付値</b>とは、全順序アーベル群 <InlineMath math="\Gamma" /> への写像 <InlineMath math="v : K^{\times} \to \Gamma" /> で、次の 2 条件を満たすものをいう。</p>
                <p className="mt-2">(1) <InlineMath math="v(x y) = v(x) + v(y)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="x + y \neq 0" /> なら <InlineMath math="v(x + y) \geq \min (v(x), v(y))" /> である。</p>
                <p className="mt-2">像 <InlineMath math="v(K^{\times})" /> を<b>値群（value group）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-2 (p進付値)">
                <p>有理数 <InlineMath math="x = p^n a/b" />（<InlineMath math="p \nmid a b" />）に対して <InlineMath math="v_p(x) = n" /> とすると、<InlineMath math="v_p" /> は <InlineMath math="\mathbb{Q}" /> の付値である。値群は <InlineMath math="\mathbb{Z}" /> で、<InlineMath math="\{ x \mid v_p(x) \geq 0 \} \cup \{ 0 \}" /> は <InlineMath math="\mathbb{Z}_{(p)}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">付値があれば、値が <InlineMath math="0" /> 以上の元の全体が付値環です。逆に付値環からは、単元で割った群として値群が作れます。付値と付値環は、同じものの 2 つの表し方です。</p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (付値と付値環)">
                <p>(1) 付値 <InlineMath math="v" /> に対して、<InlineMath math="V_v = \{ x \mid v(x) \geq 0 \} \cup \{ 0 \}" /> は <InlineMath math="K" /> の付値環である。</p>
                <p className="mt-2">(2) 付値環 <InlineMath math="V" /> に対して、<InlineMath math="\Gamma = K^{\times}/V^{\times}" /> に順序 <InlineMath math="x V^{\times} \leq y V^{\times} \iff y/x \in V" /> を入れると、自然な写像は付値で、その付値環は <InlineMath math="V" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="V_v" /> は <InlineMath math="1" /> を含み、積と和で閉じる。<InlineMath math="v(x) + v(x^{-1}) = v(1) = 0" /> なので、<InlineMath math="x" /> か <InlineMath math="x^{-1}" /> のどちらかが <InlineMath math="V_v" /> に入る。</p>
                <p className="mt-2">(2) 順序は全順序で、積と両立する。和の条件は、<InlineMath math="y/x \in V" /> なら <InlineMath math="(x + y)/x = 1 + y/x \in V" /> であることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">付値環の存在と整閉包</h2>

            <p className="leading-relaxed">次は存在の問題です。付値環は、どの素イデアルの上にも作れるでしょうか。環を少しずつ大きくしていく方針をとります。元を添加しても、極大イデアルが全体にならないことが必要です。そのための補題を示します。</p>

            <ContentBox type="lemma" title="Lemma 5.1-1 (添加しても極大イデアルが残る)">
                <p><InlineMath math="(B, \mathfrak{n})" /> を体 <InlineMath math="K" /> の局所部分環、<InlineMath math="x \in K^{\times}" /> とする。<InlineMath math="\mathfrak{n} B[x] \neq B[x]" /> と <InlineMath math="\mathfrak{n} B[x^{-1}] \neq B[x^{-1}]" /> の少なくとも一方が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>両方が成り立たないとすると、<InlineMath math="a_i, b_i \in \mathfrak{n}" /> で次が成り立つ。</p>
                <BlockMath math="1 = a_0 + a_1 x + \cdots + a_m x^m" />
                <BlockMath math="1 = b_0 + b_1 x^{-1} + \cdots + b_k x^{-k}" />
                <p className="mt-2"><InlineMath math="m" />、<InlineMath math="k" /> を最小にとり、<InlineMath math="m \geq k" /> とする。<InlineMath math="1 - b_0" /> は単元なので、第 2 式から <InlineMath math="x^k = c_1 x^{k-1} + \cdots + c_k" />（<InlineMath math="c_i \in \mathfrak{n}" />）となる。<InlineMath math="x^{m-k}" /> を掛けて第 1 式に代入すると、次数が <InlineMath math="m" /> より小さい関係式ができ、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">補題により、元 <InlineMath math="x" /> かその逆元の少なくとも一方は、安全に添加できます。これとツォルンの補題から、付値環が作れます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-2 (付値環の存在)">
                <p><InlineMath math="A" /> を体 <InlineMath math="K" /> の部分環、<InlineMath math="\mathfrak{p}" /> を <InlineMath math="A" /> の素イデアルとする。このとき、<InlineMath math="A \subset V" /> で、極大イデアル <InlineMath math="\mathfrak{m}_V" /> が <InlineMath math="\mathfrak{m}_V \cap A = \mathfrak{p}" /> となる <InlineMath math="K" /> の付値環 <InlineMath math="V" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathfrak{m} = \mathfrak{p} A_{\mathfrak{p}}" /> とする。<InlineMath math="A_{\mathfrak{p}} \subset B \subset K" /> で <InlineMath math="\mathfrak{m} B \neq B" /> となる部分環のうち、ツォルンの補題で極大なもの <InlineMath math="B" /> をとる。<InlineMath math="\mathfrak{m} B" /> を含む極大イデアル <InlineMath math="\mathfrak{n}" /> で局所化しても条件を満たすので、極大性により <InlineMath math="B" /> は局所環である。</p>
                <p className="mt-2"><InlineMath math="x \in K^{\times}" /> とする。Lemma 5.1-1 により、<InlineMath math="\mathfrak{n} B[x]" /> か <InlineMath math="\mathfrak{n} B[x^{-1}]" /> の一方は真のイデアルで、対応する環は条件を満たす。極大性により <InlineMath math="x \in B" /> か <InlineMath math="x^{-1} \in B" /> である。<InlineMath math="\mathfrak{m}_B \cap A_{\mathfrak{p}} \supset \mathfrak{m}" /> なので、引き戻しは <InlineMath math="\mathfrak{p}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">付値環は整閉です。付値環の存在定理と合わせると、整閉包が、環を含むすべての付値環の共通部分として表されます。</p>

            <ContentBox type="theorem" title="Theorem 5.1-3 (整閉包の記述)">
                <p><InlineMath math="A" /> を体 <InlineMath math="K" /> の部分環とする。<InlineMath math="K" /> における <InlineMath math="A" /> の整閉包は、<InlineMath math="A" /> を含む <InlineMath math="K" /> の付値環全体の共通部分である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>整な元は、<InlineMath math="A" /> を含む付値環で整で、付値環は整閉なので、共通部分に入る。</p>
                <p className="mt-2">逆に <InlineMath math="x" /> が <InlineMath math="A" /> 上整でないとする。<InlineMath math="x \in A[x^{-1}]" /> なら関係式から <InlineMath math="x" /> が整になるので、<InlineMath math="x \notin A[x^{-1}]" /> である。よって <InlineMath math="x^{-1}" /> は <InlineMath math="A[x^{-1}]" /> の単元でなく、<InlineMath math="x^{-1}" /> を含む素イデアル <InlineMath math="\mathfrak{p}" /> がある。Theorem 5.1-2 により <InlineMath math="\mathfrak{m}_V \cap A[x^{-1}] = \mathfrak{p}" /> となる <InlineMath math="V" /> をとると、<InlineMath math="x^{-1} \in \mathfrak{m}_V" /> なので <InlineMath math="x \notin V" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理は、整かどうかを「すべての付値で値が <InlineMath math="0" /> 以上」という条件に言い換えます。幾何学の言葉で解釈してみます。</p>

            <ContentBox type="remark" title="付値の意味">
                <p>曲線の場合、付値は関数の零点の位数や極の位数を表します。<InlineMath math="v_p(x) \geq 0" /> は、点 <InlineMath math="p" /> で <InlineMath math="x" /> に極がないことを意味します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、付値環と付値を導入し、整閉包を付値で記述しました。次の節では、値が整数になる場合を詳しく調べます。</p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>付値環は、<InlineMath math="K" /> の任意の元かその逆元を含む整域で、局所環かつ整閉である。</li>
                    <li>付値と付値環は対応する。</li>
                    <li>体の部分環の整閉包は、それを含む付値環の共通部分である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
