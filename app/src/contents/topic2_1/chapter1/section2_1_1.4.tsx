import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function LinearCombinationsAndSpan() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                ベクトル空間の中に「部分空間」を作り出す最も代表的で汎用的な方法が、いくつかのベクトルを「混ぜ合わせる」ことです。
                このようにベクトルを定数倍して足し合わせる操作を<strong>線形結合</strong>と呼び、それらで埋め尽くされる空間を<strong>生成系（スパン）</strong>と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 線形結合
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">線形結合</h2>

            <p className="leading-relaxed">
                ベクトル空間に備わっている演算は、和とスカラー倍の2つだけです。そこで、与えられたいくつかのベクトルから、この2つの演算だけを使って新しいベクトルを作ることを考えます。これが、空間の構造を調べるときの出発点になります。
            </p>

            <ContentBox type="definition" title="Definition 1.4-1 （線形結合 / Linear Combination）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> のいくつかのベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n" /> とスカラー <InlineMath math="c_1, c_2, \dots, c_n" /> を用いて、
                </p>
                <BlockMath math="c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n" />
                <p>
                    の形で表されるベクトルを、ベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n" /> の<b>線形結合</b>（または一次結合）という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 （線形結合で表せるかの判定）">
                <p><InlineMath math="\boldsymbol{b}=(4,3,5)" /> が <InlineMath math="\boldsymbol{v}_1=(1,1,1)" />、<InlineMath math="\boldsymbol{v}_2=(1,2,3)" /> の線形結合で書けるか調べる。<InlineMath math="\boldsymbol{b}=c_1\boldsymbol{v}_1+c_2\boldsymbol{v}_2" /> とおくと、<InlineMath math="c_1+c_2=4" />、<InlineMath math="c_1+2c_2=3" />、<InlineMath math="c_1+3c_2=5" /> である。第1式と第2式から <InlineMath math="c_2=-1" />、<InlineMath math="c_1=5" /> を得るが、第3式の左辺は <InlineMath math="5+3(-1)=2\neq 5" /> となり矛盾する。したがって <InlineMath math="\boldsymbol{b}" /> は <InlineMath math="\boldsymbol{v}_1,\boldsymbol{v}_2" /> の線形結合では表せない。</p>
            </ContentBox>

            <p className="mt-4">
                ベクトル空間の演算は「和」と「スカラー倍」の2つしかありません。この2つを組み合わせてできる「あらゆる可能性」の形が線形結合です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 生成系（スパン）
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">生成系（スパン）</h2>

            <p className="leading-relaxed">
                線形結合を1つ作ることはできましたが、係数を自由に動かしたときに、与えられたベクトルから到達できるベクトルの全体はどうなるでしょうか。この「到達できる範囲」を、空間の部分集合として定式化します。
            </p>

            <ContentBox type="definition" title="Definition 1.4-2 （生成系・スパン / Span）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> のベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n" /> に対し、これらを用いた<b>すべての線形結合の集合</b>を、<InlineMath math="\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}" /> の<b>張る部分空間</b>（または生成される部分空間）といい、次のように表す。
                </p>
                <BlockMath math="\begin{aligned} \mathrm{Span}&\{\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n\} \\ &= \{ c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n \mid c_i \in K \} \end{aligned}" />
                <p className="mt-2 text-sm">
                    （記号として <InlineMath math="\langle \boldsymbol{v}_1, \dots, \boldsymbol{v}_n \rangle" /> を用いることもある）
                </p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 1.4-2 （<InlineMath math="\mathbb{R}^3" /> のスパン）</span>}>
                <p><InlineMath math="\mathrm{Span}\{(1,0,0),(0,1,0)\}=\{(a,b,0)\mid a,b\in\mathbb{R}\}" /> は <InlineMath math="xy" /> 平面（<InlineMath math="z=0" />）である。<InlineMath math="(2,3,0)=2(1,0,0)+3(0,1,0)" /> はこのスパンに含まれるが、<InlineMath math="(0,0,1)" /> は第3成分が <InlineMath math="0" /> でないので含まれない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-3 （冗長な生成系）">
                <p><InlineMath math="\mathrm{Span}\{(1,2),(2,4)\}" /> を考える。<InlineMath math="(2,4)=2(1,2)" /> であるから、任意の線形結合は <InlineMath math="c_1(1,2)+c_2(2,4)=(c_1+2c_2)(1,2)" /> となり、直線 <InlineMath math="y=2x" /> に一致する。2本のベクトルを使っても <InlineMath math="\mathbb{R}^2" /> 全体は生成できない。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">スパンの性質</h2>
            <ContentBox type="proposition" title="Proposition 1.4-1 （スパンは最小の部分空間である）">
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li>集合 <InlineMath math="W = \mathrm{Span}\{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}" /> は、それ自体が <InlineMath math="V" /> の<strong>部分空間</strong>となる。</li>
                    <li><InlineMath math="W" /> は、元のベクトル <InlineMath math="\boldsymbol{v}_1, \dots, \boldsymbol{v}_n" /> を<strong>すべて含む最小の部分空間</strong>である。</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 1.4-1 は、スパンが部分空間であり、しかも与えられたベクトルを含む最小の部分空間であることを主張しています。部分空間であることは Theorem 1.3-1 の3条件で確かめられ、最小性は部分空間が和とスカラー倍で閉じていることから従います。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W" /> に属するベクトルは <InlineMath math="\boldsymbol{x}=c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n" /> の形に書ける。</p>
                <p className="mt-2"><InlineMath math="W" /> が部分空間であることを Theorem 1.3-1 を用いて示す。すべての係数を <InlineMath math="0" /> とすれば <InlineMath math="0\boldsymbol{v}_1+\dots+0\boldsymbol{v}_n=\boldsymbol{0}" /> であるから <InlineMath math="\boldsymbol{0}\in W" /> である。<InlineMath math="\boldsymbol{x}=\sum c_i\boldsymbol{v}_i" />、<InlineMath math="\boldsymbol{y}=\sum d_i\boldsymbol{v}_i" /> に対して <InlineMath math="\boldsymbol{x}+\boldsymbol{y}=\sum(c_i+d_i)\boldsymbol{v}_i\in W" /> であり、スカラー <InlineMath math="k" /> に対して <InlineMath math="k\boldsymbol{x}=\sum(kc_i)\boldsymbol{v}_i\in W" /> である。よって <InlineMath math="W" /> は部分空間である。また、各 <InlineMath math="\boldsymbol{v}_j" /> は <InlineMath math="c_j=1" />、他の係数を <InlineMath math="0" /> とした線形結合であるから <InlineMath math="W" /> に属する。</p>
                <p className="mt-2">最小性を示す。<InlineMath math="W'" /> を <InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> をすべて含む <InlineMath math="V" /> の部分空間とする。<InlineMath math="W'" /> はスカラー倍について閉じているので <InlineMath math="c_i\boldsymbol{v}_i\in W'" /> であり、和について閉じているので <InlineMath math="c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n\in W'" /> である。したがって <InlineMath math="W\subset W'" /> であり、<InlineMath math="W" /> は <InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> を含む最小の部分空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                スパンの性質を、具体的なベクトルの組で確かめてみましょう。
            </p>


            <ContentBox type="example" title="Example 1.4-4 （スパンが変わらない例）">
                <p><InlineMath math="\boldsymbol{v}_3=\boldsymbol{v}_1+\boldsymbol{v}_2" /> とすると、<InlineMath math="c_1\boldsymbol{v}_1+c_2\boldsymbol{v}_2+c_3\boldsymbol{v}_3=(c_1+c_3)\boldsymbol{v}_1+(c_2+c_3)\boldsymbol{v}_2" /> となる。したがって <InlineMath math="\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2,\boldsymbol{v}_3\}\subseteq\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2\}" /> であり、逆の包含は自明なので <InlineMath math="\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2\}=\mathrm{Span}\{\boldsymbol{v}_1,\boldsymbol{v}_2,\boldsymbol{v}_3\}" /> である。既存の線形結合で表されるベクトルを加えてもスパンは変わらない。</p>
            </ContentBox>

            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg mt-6">
                <h3 className="font-bold text-lg mb-2">スパンの幾何学的イメージ</h3>
                <p>
                    <InlineMath math="\mathbb{R}^3" /> を例に考えます。
                </p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>ゼロでない1つのベクトル <InlineMath math="\boldsymbol{v}_1" /> の張る空間：<InlineMath math="\mathrm{Span}\{\boldsymbol{v}_1\}" /> は、「原点を通る<strong>直線</strong>」になります。</li>
                    <li>直線上になく互いに平行でない2つのベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2" /> の張る空間：<InlineMath math="\mathrm{Span}\{\boldsymbol{v}_1, \boldsymbol{v}_2\}" /> は、「原点を通る<strong>平面</strong>」になります。</li>
                </ul>
            </div>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <ContentBox type="remark" title="「生成する」という言葉の意味">
                <p>スパンは、与えられたベクトルから和とスカラー倍だけで到達できるベクトルの全体です。たとえば <InlineMath math="\mathbb{R}^3" /> の1本の非零ベクトルのスパンは原点を通る直線、線形独立な2本のスパンは原点を通る平面、線形独立な3本のスパンは空間全体になります。ベクトルの本数を増やしてもスパンが大きくならない場合は、追加したベクトルが既存のベクトルの線形結合で表せていることを意味し、この観察が次章の線形独立性と基底の考え方につながります。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節で扱った「線形結合と生成系」の内容を、次にまとめます。続く §1.5 では「部分空間の和と直和」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトルを定数倍して足し合わせたものを<strong>線形結合</strong>という（Definition 1.4-1）。</li>
                    <li>与えられた有限個のベクトルの中だけで作れる「すべての線形結合」の集まりを<strong>スパン（生成系）</strong>と呼ぶ（Definition 1.4-2）。</li>
                    <li>いくつかのベクトルを与えさえすれば、そのスパンを考えることで「原点を含む直線や平面」のような<strong>必ず部分空間になる集合</strong>を自動的に作り出すことができる（Proposition 1.4-1）。</li>
                    <li>線形結合で表せるかどうかは連立方程式で判定でき（Example 1.4-1）、既存のベクトルの線形結合を加えてもスパンは変わらない（Example 1.4-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
