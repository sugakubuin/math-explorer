import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Morphisms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまで、アフィン代数的集合と射影代数的集合を別々に扱ってきました。しかし、原点を除いた平面のように、どちらでもない図形も自然に現れます。</p>

            <p className="leading-relaxed">そこで、射影代数的集合の開部分集合をまとめて考えます。この中にはアフィンも射影も含まれます。その上の正則関数と写像を定義し、さらに「ほとんどの点で同じ」という粗い同値である双有理同値を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">準射影多様体</h2>

            <ContentBox type="definition" title="Definition 3.4-1 (準射影多様体)">
                <p>射影代数的集合の開部分集合を<b>準射影多様体</b>という。関数 <InlineMath math="\varphi : X \to k" /> が、各点の近くで <InlineMath math="\varphi = F/G" />（<InlineMath math="F" />、<InlineMath math="G" /> は同じ次数の斉次多項式で <InlineMath math="G" /> は零点をもたない）と書けるとき<b>正則</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-1 (準射影多様体の例)">
                <p>射影代数的集合、アフィン代数的集合（<InlineMath math="U_0" /> の中の閉集合）、原点を除いた平面 <InlineMath math="\mathbb{A}^2 \setminus \{ 0 \}" /> は、すべて準射影多様体である。</p>
            </ContentBox>

            <p className="leading-relaxed">準射影多様体の上では、正則関数を、局所的に同じ次数の斉次式の比で書ける関数として定めます。比にすると定数倍の自由度が打ち消し合うので、値が定まります。</p>

            <p className="leading-relaxed">この定義は、アフィンの場合には第1章の定義と一致します。非斉次化すると、斉次式の比が多項式の比になるからです。次に、写像を定めます。</p>

            <ContentBox type="definition" title="Definition 3.4-2 (射)">
                <p>連続写像 <InlineMath math="f : X \to Y" /> で、任意の開集合 <InlineMath math="V \subset Y" /> と <InlineMath math="V" /> 上の正則関数 <InlineMath math="\varphi" /> に対し、<InlineMath math="\varphi \circ f" /> が <InlineMath math="f^{-1}(V)" /> で正則になるものを<b>射</b>（<b>正則写像</b>）という。逆写像も射であるとき<b>同型</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-2 (同型の例)">
                <p><InlineMath math="\mathbb{P}^1 \to V(X_1^2 - X_0 X_2)" />、<InlineMath math="[s : t] \mapsto [s^2 : s t : t^2]" /> は同型である。逆は <InlineMath math="X_0 \neq 0" /> で <InlineMath math="[X_0 : X_1]" />、<InlineMath math="X_2 \neq 0" /> で <InlineMath math="[X_1 : X_2]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">射の定義は、正則関数を正則関数に引き戻すという、関数の言葉で述べています。実際に射かどうかを調べるには、もっと簡単な条件がほしくなります。行き先がアフィンなら、座標の成分を見るだけで足ります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (アフィンへの射)">
                <p><InlineMath math="Y \subset \mathbb{A}^m" /> をアフィン代数的集合とする。写像 <InlineMath math="f = (f_1, \ldots, f_m) : X \to Y" /> が射であることと、各 <InlineMath math="f_j" /> が <InlineMath math="X" /> 上の正則関数であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>射なら、座標関数 <InlineMath math="y_j" /> の引き戻し <InlineMath math="f_j" /> は正則である。逆に <InlineMath math="f_j" /> が正則なら、多項式の分数 <InlineMath math="g(y)/h(y)" /> の引き戻しは <InlineMath math="g(f)/h(f)" /> で局所的に正則である。閉集合 <InlineMath math="V(g)" /> の逆像 <InlineMath math="\{ g(f) = 0 \}" /> は閉なので連続である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次に、どの開集合がアフィンかを調べます。超曲面を除いた部分は、変数を 1 つ追加して <InlineMath math="f t = 1" /> という方程式を課すことで、アフィン代数的集合として実現できます。したがって基本開集合は、再びアフィンになります。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (基本開集合はアフィン)">
                <p>アフィン代数的集合 <InlineMath math="X \subset \mathbb{A}^n" /> と <InlineMath math="f \in k[X]" /> に対して、<InlineMath math="D(f)" /> はアフィン代数的集合 <InlineMath math="V(I(X), t f - 1) \subset \mathbb{A}^{n+1}" /> に同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \mapsto (a, 1/f(a))" /> と射影 <InlineMath math="(a, t) \mapsto a" /> は互いに逆な写像である。前者の成分は正則関数で（Proposition 3.4-1）、後者は多項式なので、ともに射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">基本開集合は開集合の基になるので、どの準射影多様体もアフィンな開集合で覆われます。局所的な性質は、すべてアフィンの場合に帰着できるわけです。</p>

            <p className="leading-relaxed">一方、アフィンでない開集合もあります。次の例は、第2章で求めた正則関数の環を使います。</p>

            <ContentBox type="example" title="Example 3.4-3 (原点を除いた平面)">
                <p><InlineMath math="U = \mathbb{A}^2 \setminus \{ 0 \}" /> の正則関数は <InlineMath math="k[x, y]" /> である（Theorem 2.3-2）。<InlineMath math="U" /> がアフィンなら、包含 <InlineMath math="U \to \mathbb{A}^2" /> が座標環の同型を与え、Theorem 1.4-1 により同型になる。しかし原点が像にないので矛盾する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">有理写像と双有理同値</h2>

            <p className="leading-relaxed">以下、<InlineMath math="X" />、<InlineMath math="Y" /> は既約な準射影多様体とします。既約なら空でない開集合は稠密なので、射はごく小さな開集合の上の値で決まってしまいます。</p>

            <p className="leading-relaxed">次の補題は、2 つの射が空でない開集合で一致すれば、全体で一致することを保証します。これが有理写像の定義を支えます。</p>

            <ContentBox type="lemma" title="Lemma 3.4-1 (射の一致集合)">
                <p>射 <InlineMath math="f, g : X \to Y" /> の一致する点の集合は、<InlineMath math="X" /> の閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(a) \neq g(a)" /> とする。2 点をともに通らない超平面をとり、座標変換すると、<InlineMath math="f(a)" />、<InlineMath math="g(a)" /> はともに <InlineMath math="U_0" /> に入る。<InlineMath math="f^{-1}(U_0) \cap g^{-1}(U_0)" /> で座標の正則関数がどれか異なる値をとるので、<InlineMath math="a" /> の近くで <InlineMath math="f \neq g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">複素解析で解析接続を考えたように、開集合の上で定義された射は、定義域を広げられる限り広げて同じものとみなせます。こうして、一部の点では定義されない写像を考えることができます。</p>

            <ContentBox type="definition" title="Definition 3.4-3 (有理写像)">
                <p><InlineMath math="X" /> の空でない開集合 <InlineMath math="U" /> から <InlineMath math="Y" /> への射 <InlineMath math="f" /> の組を、重なりで一致するとき同一視した類を<b>有理写像</b> <InlineMath math="X \dashrightarrow Y" /> という。像が稠密な有理写像が合成で逆をもつとき、<b>双有理写像</b>といい、<InlineMath math="X" /> と <InlineMath math="Y" /> は<b>双有理同値</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.4-4 (有理写像の例)">
                <p><InlineMath math="\mathbb{A}^1 \to V(y^2 - x^3)" />、<InlineMath math="t \mapsto (t^2, t^3)" /> の逆は <InlineMath math="(x, y) \mapsto y/x" /> で、原点を除いた開集合で定義される。よって尖点曲線は直線と双有理同値である。</p>
            </ContentBox>

            <p className="leading-relaxed">有理写像が定義されない点があるため、関数の方も開集合ごとに考えます。<InlineMath math="X" /> の<b>関数体</b> <InlineMath math="k(X)" /> は、空でない開集合の正則関数の類の体で、アフィン開集合の関数体に一致します。</p>

            <p className="leading-relaxed">アフィンの射が座標環の準同型に対応したように、支配的な有理写像は、関数体の埋め込みに対応します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (有理写像と関数体)">
                <p>像が稠密な有理写像 <InlineMath math="X \dashrightarrow Y" /> は、<InlineMath math="k" /> 上の体の埋め込み <InlineMath math="k(Y) \to k(X)" /> と 1 対 1 に対応する。特に、<InlineMath math="X" /> と <InlineMath math="Y" /> が双有理同値であることと <InlineMath math="k(X) \cong k(Y)" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Y" /> はアフィンとしてよい。有理写像 <InlineMath math="f" /> の引き戻し <InlineMath math="\varphi \mapsto \varphi \circ f" /> は、像が稠密なので単射で、体の埋め込みになる。逆に埋め込み <InlineMath math="\theta" /> に対し、<InlineMath math="k[Y]" /> の生成元 <InlineMath math="y_j" /> の像 <InlineMath math="\theta(y_j)" /> はある開集合 <InlineMath math="U" /> で正則で、<InlineMath math="k[Y] \to \mathcal{O}(U)" /> は単射な準同型である。<InlineMath math="U" /> をアフィンにとると Theorem 1.4-1 により射 <InlineMath math="U \to Y" /> が定まり、Proposition 1.4-2 により像は稠密である。2 つの対応は互いに逆で、合成と両立する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、双有理な分類は、有限生成な拡大体の分類と同じになります。幾何の問題が、体論の問題になるわけです。中でも基本的なのは、関数体が有理関数体になる多様体です。</p>

            <ContentBox type="example" title="Example 3.4-5 (有理多様体)">
                <p>射影空間 <InlineMath math="\mathbb{P}^n" /> と <InlineMath math="\mathbb{A}^n" /> の関数体は <InlineMath math="k(x_1, \ldots, x_n)" /> である。このような多様体を<b>有理多様体</b>という。円錐曲線は有理曲線である。</p>
            </ContentBox>

            <p className="leading-relaxed">双有理同値は、同型よりも粗い分類です。尖点曲線と直線のように、特異点の有無は区別されません。まず双有理で分類し、次に同じ類の中の違いを調べる、という二段構えがよく使われます。</p>

            <ContentBox type="remark" title="双有理幾何">
                <p>高次元の代数多様体の分類は、まず双有理同値で分けるところから始まります。特異点の解消は、双有理な射で非特異な模型を作る問題です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、準射影多様体と射、有理写像を定義しました。次の節では、射影多様体の直積と、高次の埋め込みを構成します。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>準射影多様体は射影代数的集合の開部分集合で、正則関数は斉次式の比で局所的に書ける。</li>
                    <li>射は正則関数を引き戻す連続写像である。</li>
                    <li>有理写像は、開集合上の射の類である。</li>
                    <li>双有理同値は、関数体の同型と同じである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
