import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExponentialGeneratingFunctions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">通常型母関数では、2つの数列の積 <InlineMath math="\displaystyle \sum_k a_k b_{n-k}" /> が級数の積に対応しました。これは、大きさ <InlineMath math="n" /> の対象を「前の <InlineMath math="k" /> 個」と「後ろの <InlineMath math="n - k" /> 個」に区切る数え方に向いています。</p>

            <p className="leading-relaxed">一方、置換や集合の分割のように、元に名前（ラベル）がついた対象では、<InlineMath math="[n]" /> を2つの部分に分ける方法が <InlineMath math="\binom{n}{k}" /> 通りあり、数え方は <InlineMath math="\displaystyle \sum_k \binom{n}{k}a_k b_{n-k}" /> の形になります。この二項係数つきの積をそのまま級数の積に写すのが、係数を <InlineMath math="n!" /> で割った指数型母関数です。</p>

            <p className="leading-relaxed">この節では、指数型母関数を定義し、ラベル付きの対象を組み合わせる操作が指数型母関数の積になることを示します。応用として、固定点のない置換（完全順列）の個数を求めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数型母関数</h2>

            <p className="leading-relaxed">高校の微分積分では <InlineMath math="e^x" /> を関数として学びますが、ここでは収束を問わない形式的冪級数として定義します。微分積分学で学ぶ <InlineMath math="e^x" /> のマクローリン展開と同じ係数です。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (指数型母関数)">
                <p>数列 <InlineMath math="(a_n)_{n \ge 0}" /> に対して、形式的冪級数</p>
                <BlockMath math="\hat{A}(x) = \sum_{n \ge 0}a_n\frac{x^n}{n!}" />
                <p>を、数列 <InlineMath math="(a_n)" /> の <b>指数型母関数（exponential generating function）</b>という。実数 <InlineMath math="a" /> に対して、形式的冪級数 <InlineMath math="e^{ax}" /> を次で定める。<InlineMath math="e^{x}" /> は <InlineMath math="a = 1" /> の場合である。</p>
                <BlockMath math="e^{ax} = \sum_{n \ge 0}a^n\frac{x^n}{n!}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (基本的な指数型母関数)">
                <p>(1) <InlineMath math="a_n = 1" /> の指数型母関数は <InlineMath math="e^x" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="a_n = n!" />（<InlineMath math="[n]" /> の並べ方の数）の指数型母関数は <InlineMath math="\displaystyle \sum_n x^n = 1/(1-x)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="a_n = k^n" />（<InlineMath math="[n]" /> から <InlineMath math="[k]" /> への写像の個数）の指数型母関数は <InlineMath math="e^{kx}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">関数の <InlineMath math="e^x" /> では <InlineMath math="e^{a x}e^{bx} = e^{(a+b)x}" /> が成り立ちました。形式的冪級数でも、これは係数の計算で確かめられます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (指数法則)">
                <p>実数 <InlineMath math="a, b" /> に対して、形式的冪級数として次が成り立つ。とくに <InlineMath math="e^{ax}e^{-ax} = 1" /> である。</p>
                <BlockMath math="e^{ax}e^{bx} = e^{(a+b)x}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>左辺の <InlineMath math="x^n" /> の係数は、二項定理（Theorem 1.2-1）より次のとおりで、右辺の係数に等しい。</p>
                <BlockMath math="\begin{aligned} \sum_{k=0}^{n}\frac{a^k}{k!}\cdot\frac{b^{n-k}}{(n-k)!} &= \frac{1}{n!}\sum_{k=0}^{n}\binom{n}{k}a^k b^{n-k} \\ &= \frac{(a+b)^n}{n!} \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この証明で起きたことを一般化すると、指数型母関数の積が、二項係数つきの畳み込みに対応することが分かります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-2 (二項畳み込み)">
                <p>数列 <InlineMath math="(a_n), (b_n)" /> の指数型母関数を <InlineMath math="\hat{A}, \hat{B}" /> とする。数列 <InlineMath math="(c_n)" /> を次で定めると、その指数型母関数は <InlineMath math="\hat{A}\hat{B}" /> である。</p>
                <BlockMath math="c_n = \sum_{k=0}^{n}\binom{n}{k}a_k b_{n-k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{A}\hat{B}" /> の <InlineMath math="x^n" /> の係数は次のとおりで、<InlineMath math="c_n/n!" /> に等しい。</p>
                <BlockMath math="\sum_{k=0}^{n}\frac{a_k}{k!}\cdot\frac{b_{n-k}}{(n-k)!} = \frac{1}{n!}\sum_{k=0}^{n}\binom{n}{k}a_k b_{n-k}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ラベル付き構造の積</h2>

            <p className="leading-relaxed">二項畳み込みが現れる典型的な状況を、「構造」という言葉で整理します。置換、写像、集合の分割など、有限集合の上に何かを載せたものを考えます。大事なのは、個数が集合の元の名前によらず、元の個数だけで決まることです。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (ラベル付き構造とその積)">
                <p>各有限集合 <InlineMath math="S" /> に有限集合 <InlineMath math="\mathcal{A}[S]" /> を対応させ、その個数が <InlineMath math="|S|" /> だけで決まるとき、<InlineMath math="\mathcal{A}" /> を <b>ラベル付き構造の族</b>といい、<InlineMath math="\mathcal{A}[S]" /> の元を <InlineMath math="S" /> 上の <InlineMath math="\mathcal{A}" /> 構造という。<InlineMath math="a_n = |\mathcal{A}[[n]]|" /> とする。<InlineMath math="\mathcal{A}" /> の指数型母関数とは、数列 <InlineMath math="(a_n)" /> の指数型母関数のことである。</p>
                <p className="mt-2">2つの族 <InlineMath math="\mathcal{A}, \mathcal{B}" /> の <b>積</b> <InlineMath math="\mathcal{A} \cdot \mathcal{B}" /> を、<InlineMath math="S" /> 上の構造が「<InlineMath math="S" /> の部分集合 <InlineMath math="T" />、<InlineMath math="T" /> 上の <InlineMath math="\mathcal{A}" /> 構造、<InlineMath math="S \setminus T" /> 上の <InlineMath math="\mathcal{B}" /> 構造」の3つ組であるものとして定める。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-2 (2文字の語)">
                <p>各集合 <InlineMath math="S" /> にただ1つの構造（「<InlineMath math="S" /> という集合であること」）を対応させる族を <InlineMath math="\mathcal{E}" /> とすると、<InlineMath math="a_n = 1" /> で指数型母関数は <InlineMath math="e^x" /> である。積 <InlineMath math="\mathcal{E} \cdot \mathcal{E}" /> の <InlineMath math="[n]" /> 上の構造は、部分集合 <InlineMath math="T" /> を選ぶことと同じで、<InlineMath math="T" /> を文字 <InlineMath math="a" /> の位置、残りを文字 <InlineMath math="b" /> の位置とみれば、<InlineMath math="a, b" /> からなる長さ <InlineMath math="n" /> の語に対応する。その個数 <InlineMath math="2^n" /> の指数型母関数 <InlineMath math="e^{2x}" /> は、確かに <InlineMath math="e^x \cdot e^x" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この例で見たことが、一般の族について成り立ちます。積の構造を数えるには、ラベルの集合をどう2つに分けるかを選び、それぞれの部分に構造を載せればよいのです。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (積の公式)">
                <p>ラベル付き構造の族 <InlineMath math="\mathcal{A}, \mathcal{B}" /> の指数型母関数を <InlineMath math="\hat{A}, \hat{B}" /> とすると、積 <InlineMath math="\mathcal{A} \cdot \mathcal{B}" /> の指数型母関数は <InlineMath math="\hat{A}\hat{B}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[n]" /> 上の <InlineMath math="\mathcal{A} \cdot \mathcal{B}" /> 構造を、<InlineMath math="|T| = k" /> で分類する。<InlineMath math="k" /> 元の <InlineMath math="T" /> は <InlineMath math="\binom{n}{k}" /> 個あり、各 <InlineMath math="T" /> について <InlineMath math="T" /> 上の <InlineMath math="\mathcal{A}" /> 構造は <InlineMath math="a_k" /> 個、<InlineMath math="[n] \setminus T" /> 上の <InlineMath math="\mathcal{B}" /> 構造は <InlineMath math="b_{n-k}" /> 個ある（個数は元の個数だけで決まる）。積の法則と和の法則より、構造の個数は <InlineMath math="\displaystyle \sum_k\binom{n}{k}a_k b_{n-k}" /> であり、Proposition 2.4-2 より主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積の公式の使い方は、「数えたい構造を、既知の構造の積に分解する」ことです。次の例では、置換を「固定点の部分」と「固定点のない部分」に分けます。<InlineMath math="\sigma(i) = i" /> となる <InlineMath math="i" /> を <InlineMath math="\sigma" /> の <b>固定点</b>といい、固定点のない置換を <b>完全順列（derangement）</b>といいます。完全順列は §3.2 で包除原理を使って改めて扱います。</p>

            <ContentBox type="example" title="Example 2.4-3 (完全順列の指数型母関数)">
                <p><InlineMath math="[n]" /> の完全順列の個数を <InlineMath math="D_n" /> とし（<InlineMath math="D_0 = 1" />）、その指数型母関数を <InlineMath math="\hat{D}" /> とする。置換 <InlineMath math="\sigma" /> は、固定点の集合 <InlineMath math="T" /> と、残りの集合 <InlineMath math="[n] \setminus T" /> の上で <InlineMath math="\sigma" /> が定める完全順列（<InlineMath math="\sigma" /> の定義域を <InlineMath math="[n] \setminus T" /> に制限したもので、<InlineMath math="\sigma|_{[n] \setminus T}" /> と書く）の組で一意に決まる。よって置換の族は <InlineMath math="\mathcal{E} \cdot \mathcal{D}" /> であり、積の公式と Example 2.4-1 (2) より次を得る。</p>
                <BlockMath math="\frac{1}{1-x} = e^x\hat{D}(x), \qquad \hat{D}(x) = \frac{e^{-x}}{1-x}" />
                <p>Proposition 2.1-4 (2) より、<InlineMath math="e^{-x}/(1-x)" /> の <InlineMath math="x^n" /> の係数は <InlineMath math="e^{-x}" /> の係数の部分和なので、次を得る。</p>
                <BlockMath math="D_n = n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}" />
                <p><InlineMath math="n = 4" /> では <InlineMath math="D_4 = 24 - 24 + 12 - 4 + 1 = 9" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-4 (文字 <InlineMath math="a" /> が偶数個の語)</span>}>
                <p><InlineMath math="a, b, c" /> からなる長さ <InlineMath math="n" /> の語で、<InlineMath math="a" /> が偶数個のものの個数を求める。語は、<InlineMath math="a" /> の位置の集合 <InlineMath math="T" />（偶数個）と、残りの位置に置く <InlineMath math="b, c" /> の語の組である。偶数個の集合にだけ構造を1つ与える族の指数型母関数は <InlineMath math="\displaystyle \sum_m \dfrac{x^{2m}}{(2m)!} = \dfrac{e^x + e^{-x}}{2}" />（係数を比べればよい）、<InlineMath math="b, c" /> の語の族の指数型母関数は <InlineMath math="e^{2x}" /> である。積の公式と Proposition 2.4-1 より、次を得る。</p>
                <BlockMath math="\frac{e^x + e^{-x}}{2}\,e^{2x} = \frac{e^{3x} + e^{x}}{2}" />
                <p>よって個数は <InlineMath math="(3^n + 1)/2" /> である。<InlineMath math="n = 2" /> では <InlineMath math="aa, bb, bc, cb, cc" /> の5個で、<InlineMath math="(9 + 1)/2 = 5" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの例のように、ラベルのある対象には指数型母関数が自然に使えます。2種類の母関数の使い分けを、まとめておきます。</p>

            <ContentBox type="remark" title="通常型と指数型の使い分け">
                <p>通常型母関数は、整数の分割や二分木のように、構成要素に名前がなく「並び方」や「形」だけを数える対象に向いています。指数型母関数は、置換や集合の分割のように、元に名前がつき、構造を組み合わせるときにラベルを振り分ける対象に向いています。どちらを使うかは、積をとる操作が <InlineMath math="\displaystyle \sum a_k b_{n-k}" /> になるか <InlineMath math="\displaystyle \sum\binom{n}{k}a_k b_{n-k}" /> になるかで判断できます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、指数型母関数を定義し、ラベル付き構造の積が指数型母関数の積になることを示して、完全順列の個数などを求めました。次の節では、集合の分割の総数であるベル数を、積の公式と形式微分を使って調べ、その指数型母関数が <InlineMath math="e^{e^x - 1}" /> になることを証明します。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指数型母関数は <InlineMath math="\displaystyle \sum a_n x^n/n!" /> で、<InlineMath math="e^{ax}e^{bx} = e^{(a+b)x}" /> が成り立つ</li>
                    <li>指数型母関数の積は、二項畳み込み <InlineMath math="\displaystyle \sum\binom{n}{k}a_k b_{n-k}" /> に対応する</li>
                    <li>ラベル付き構造の積の指数型母関数は、指数型母関数の積である</li>
                    <li>置換を固定点と完全順列に分けると、<InlineMath math="\hat{D} = e^{-x}/(1-x)" /> が得られる</li>
                </ul>
            </ContentBox>
        </section>
    );
}
