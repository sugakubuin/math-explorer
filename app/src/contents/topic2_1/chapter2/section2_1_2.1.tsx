import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function LinearIndependenceAndDependence() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前章では、いくつか与えられたベクトルを定数倍して足し合わせる「線形結合」とその集まりである「スパン（生成系）」について学びました。
                本章では、「与えられたベクトルたちの中に、<strong>無駄（他で代用できるもの）が含まれているか？</strong>」を判定する重要な概念である<strong>線形独立（一次独立）</strong>と<strong>線形従属（一次従属）</strong>について学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 線形独立と線形従属の定義
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">線形独立・線形従属の定義</h2>

            <p>
                あるベクトルが他のベクトルの線形結合で表せる場合、そのベクトルは「スパンを広げる」という意味では無駄な存在です。
                これを数学的に厳密に定義したのが以下の概念です。
            </p>

            <ContentBox type="definition" title="Definition 2.1-1 （線形独立・線形従属）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> のいくつかのベクトル <InlineMath math="\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n" /> について、以下の関係式（<b>自明な関係</b>と呼ぶ）を考える。
                </p>
                <BlockMath math="c_1 \boldsymbol{v}_1 + c_2 \boldsymbol{v}_2 + \dots + c_n \boldsymbol{v}_n = \boldsymbol{0}" />
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <b>線形独立 (Linearly Independent)：</b><br />
                        上の式が成り立つようなスカラーの組が <InlineMath math="c_1 = c_2 = \dots = c_n = 0" /> の<b>ただ1通りしかない（自明な解しかもたない）</b>とき、これらは線形独立（または一次独立）であるという。
                    </li>
                    <li>
                        <b>線形従属 (Linearly Dependent)：</b><br />
                        線形独立でないとき、すなわち <InlineMath math="c_1, \dots, c_n" /> の中に<b>少なくとも1つは <InlineMath math="0" /> でないものが存在して</b>上の式が成り立つとき、これらは線形従属（または一次従属）であるという。
                    </li>
                </ul>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 （線形独立・線形従属の例）">
                <p><InlineMath math="\mathbb{R}^2" /> の <InlineMath math="(1,0),(0,1)" /> では、<InlineMath math="c_1(1,0)+c_2(0,1)=(c_1,c_2)=(0,0)" /> から <InlineMath math="c_1=c_2=0" /> となるので線形独立である。一方 <InlineMath math="(1,2),(2,4)" /> では <InlineMath math="2(1,2)-1\cdot(2,4)=(0,0)" /> と自明でない関係式があるので線形従属である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定義式にある「自明でない関係式が存在するか」という条件が何を意味しているのか、別の角度から捉え直しておきます。
            </p>


            <ContentBox type="remark" title="定義の意味（他で代用できるか？）">
                <p>
                    線形従属の定義式で、仮に <InlineMath math="c_1 \neq 0" /> だったとします。すると方程式を変形して、
                </p>
                <BlockMath math="\boldsymbol{v}_1 = -\frac{c_2}{c_1}\boldsymbol{v}_2 - \dots - \frac{c_n}{c_1}\boldsymbol{v}_n" />
                <p>
                    のように、<InlineMath math="\boldsymbol{v}_1" /> を他のベクトルの線形結合で表すことができます。
                    つまり「<strong>どれか1つでも他のベクトルで表現（代用）できるなら線形従属、どのベクトルも他からは作り出せないなら線形独立</strong>」ということです。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                定義の理解を深めるために、いくつかの空間で実際に判定してみましょう。
            </p>


            <ContentBox type="example" title={<span>Example 2.1-2 （<InlineMath math="\mathbb{R}^3" /> の3ベクトルの判定）</span>}>
                <p><InlineMath math="(1,0,0),(0,1,0),(1,1,0)" /> について <InlineMath math="1\cdot(1,0,0)+1\cdot(0,1,0)+(-1)\cdot(1,1,0)=(0,0,0)" /> が成り立ち、係数 <InlineMath math="(1,1,-1)" /> は自明でないので線形従属である。一方、標準基底 <InlineMath math="\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3" /> では <InlineMath math="c_1\boldsymbol{e}_1+c_2\boldsymbol{e}_2+c_3\boldsymbol{e}_3=(c_1,c_2,c_3)=(0,0,0)" /> から成分比較により <InlineMath math="c_1=c_2=c_3=0" /> となり、線形独立である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 （多項式空間での判定）">
                <p>多項式空間 <InlineMath math="\mathbb{R}[x]_{\leq 2}" /> で <InlineMath math="1,x,x^2" /> が線形独立であることを確かめる。<InlineMath math="c_0+c_1x+c_2x^2=0" /> が <InlineMath math="x" /> の恒等式として成り立つとすると、<InlineMath math="x=0" /> で <InlineMath math="c_0=0" />、<InlineMath math="x=1" /> で <InlineMath math="c_1+c_2=0" />、<InlineMath math="x=-1" /> で <InlineMath math="-c_1+c_2=0" /> を得る。後の2式から <InlineMath math="c_1=c_2=0" /> となり、すべての係数が <InlineMath math="0" /> であるから線形独立である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-4 （関数空間での判定）">
                <p>関数空間 <InlineMath math="C(\mathbb{R})" /> で <InlineMath math="\sin x" /> と <InlineMath math="\cos x" /> が線形独立であることを確かめる。<InlineMath math="c_1\sin x+c_2\cos x=0" /> がすべての <InlineMath math="x" /> で成り立つとする。<InlineMath math="x=0" /> を代入すると <InlineMath math="c_2=0" />、<InlineMath math="x=\pi/2" /> を代入すると <InlineMath math="c_1=0" /> を得る。よって線形独立である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 幾何学的意味
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">幾何学的意味</h2>

            <p>
                <InlineMath math="\mathbb{R}^2" /> や <InlineMath math="\mathbb{R}^3" /> における線形独立・線形従属の様子を幾何学的にイメージしてみましょう。
            </p>

            <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg mt-6">
                <ul className="list-disc pl-5 space-y-3">
                    <li>
                        <strong>ベクトルの数が1つのとき：</strong><br />
                        <InlineMath math="\{\boldsymbol{v}\}" /> が線形独立 <InlineMath math="\Leftrightarrow \boldsymbol{v} \neq \boldsymbol{0}" />。<br />
                        零ベクトルでなければ、定数倍して <InlineMath math="\boldsymbol{0}" /> になるのは <InlineMath math="0" /> を掛けたときだけです。
                    </li>
                    <li>
                        <strong>ベクトルの数が2つのとき：</strong><br />
                        <InlineMath math="\{\boldsymbol{v}_1, \boldsymbol{v}_2\}" /> が線形独立 <InlineMath math="\Leftrightarrow" /> 2つのベクトルが<strong>同一直線上にない（平行でない）</strong>。<br />
                        線形従属であれば一方が他方の定数倍（<InlineMath math="\boldsymbol{v}_1 = k\boldsymbol{v}_2" />）となります。
                    </li>
                    <li>
                        <strong>ベクトルの数が3つのとき：</strong><br />
                        <InlineMath math="\{\boldsymbol{v}_1, \boldsymbol{v}_2, \boldsymbol{v}_3\}" /> が線形独立 <InlineMath math="\Leftrightarrow" /> 3つのベクトルが<strong>同一平面上にない</strong>。<br />
                        線形従属であれば、あるベクトルが他の2つの作る平面に乗っている（<InlineMath math="\boldsymbol{v}_3 = a\boldsymbol{v}_1 + b\boldsymbol{v}_2" /> のように空間を広げられない）状態になります。
                    </li>
                </ul>
            </div>


            <ContentBox type="example" title={<span>Example 2.1-5 （<InlineMath math="\mathbb{R}^2" /> での確認）</span>}>
                <p><InlineMath math="(1,2)" /> と <InlineMath math="(2,4)" /> は <InlineMath math="(2,4)=2(1,2)" /> より一方が他方の定数倍であり、同一直線上にあるので線形従属である。一方 <InlineMath math="(1,2)" /> と <InlineMath math="(3,1)" /> は、これらを並べた行列の行列式が <InlineMath math="1\cdot 1-2\cdot 3=-5\neq 0" /> であるから平行でなく、線形独立である。</p>
            </ContentBox>
            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 基本的な性質
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">基本的な性質</h2>

            <ContentBox type="proposition" title="Proposition 2.1-1 （零ベクトルを含む集合は線形従属）">
                <p>
                    ベクトル空間 <InlineMath math="V" /> のベクトルの集合 <InlineMath math="S = \{\boldsymbol{v}_1, \dots, \boldsymbol{v}_n\}" /> が<strong>零ベクトル <InlineMath math="\boldsymbol{0}" /> を含むならば</strong>、<InlineMath math="S" /> は必ず線形従属である。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                零ベクトルは何倍しても零ベクトルのままなので、どんな係数をつけても線形関係式の成立を妨げません。この事実を定義に従って確認します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    一般性を失わず、<InlineMath math="\boldsymbol{v}_1 = \boldsymbol{0}" /> と仮定する。<br />
                    このとき、スカラーとして <InlineMath math="c_1 = 1 \neq 0" /> を選び、残りを <InlineMath math="c_2 = \dots = c_n = 0" /> とすると、組 <InlineMath math="(c_1, c_2, \dots, c_n) = (1, 0, \dots, 0)" /> はすべてが0ではない。
                    しかし、これらのスカラーを用いた線形結合を計算すると、
                </p>
                <BlockMath math="1\cdot \boldsymbol{0} + 0\cdot \boldsymbol{v}_2 + \dots + 0\cdot \boldsymbol{v}_n = \boldsymbol{0} + \boldsymbol{0} + \dots + \boldsymbol{0} = \boldsymbol{0}" />
                <p>
                    となり、すべてが 0 ではないスカラーの組で線形結合が <InlineMath math="\boldsymbol{0}" /> になる。
                    したがって線形従属の定義を満たす。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                線形従属であることは、「ある1本が残りの線形結合で書ける」という、より直観的な形に言い換えられます。
            </p>


            <ContentBox type="proposition" title="Proposition 2.1-2 （線形従属の特徴づけ）">
                <p><InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> が線形従属であるための必要十分条件は、あるベクトル <InlineMath math="\boldsymbol{v}_i" /> が残りのベクトルの線形結合で表せることである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                「線形従属ならば1本が残りで書ける」と「その逆」の2方向を、順に示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>（<InlineMath math="\Rightarrow" />）自明でない線形関係式 <InlineMath math="c_1\boldsymbol{v}_1+\dots+c_n\boldsymbol{v}_n=\boldsymbol{0}" /> をとり、<InlineMath math="c_i\neq 0" /> となる <InlineMath math="i" /> を1つ選ぶ。この式を <InlineMath math="\boldsymbol{v}_i" /> について解くと <InlineMath math="\displaystyle \boldsymbol{v}_i=-\sum_{j\neq i}(c_j/c_i)\boldsymbol{v}_j" /> を得る。（<InlineMath math="\Leftarrow" />）<InlineMath math="\displaystyle \boldsymbol{v}_i=\sum_{j\neq i}a_j\boldsymbol{v}_j" /> と表せるなら、移項して <InlineMath math="\boldsymbol{v}_i" /> の係数が <InlineMath math="1\neq 0" /> の線形関係式 <InlineMath math="\displaystyle \sum_{j\neq i}a_j\boldsymbol{v}_j-\boldsymbol{v}_i=\boldsymbol{0}" /> を得る。これは自明でない線形関係であり、線形従属である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この特徴づけを使って、具体的なベクトルの組から従属関係を見つけてみましょう。
            </p>


            <ContentBox type="example" title="Example 2.1-6 （線形結合で表せる例）">
                <p><InlineMath math="\boldsymbol{v}_1=(1,0,1)" />、<InlineMath math="\boldsymbol{v}_2=(0,1,1)" />、<InlineMath math="\boldsymbol{v}_3=(1,2,3)" /> について、<InlineMath math="\boldsymbol{v}_1+2\boldsymbol{v}_2=(1,0,1)+(0,2,2)=(1,2,3)=\boldsymbol{v}_3" /> が成り立つ。<InlineMath math="\boldsymbol{v}_3" /> が他の2つの線形結合で表されるので、Proposition 2.1-2 により線形従属である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                この節では「線形独立・従属の定義」を学びました。大切な点を次に整理します。続く §2.2 では「線形独立の判定法」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="c_1\boldsymbol{v}_1 + \dots + c_n\boldsymbol{v}_n = \boldsymbol{0}" /> となるのが <InlineMath math="c_1 = \dots = c_n = 0" /> のみであるとき、<strong>線形独立</strong>という（Definition 2.1-1）。</li>
                    <li>上の式が <InlineMath math="0" /> 以外のスカラーを含んで成り立つとき、<strong>線形従属</strong>といい、これは「どれかのベクトルが他で代用できる（無駄がある）」状態である（Remark）。</li>
                    <li>零ベクトルを含むベクトルの組は、常に線形従属になる（Proposition 2.1-1）。</li>
                    <li>線形従属であることは、あるベクトルが他のベクトルの線形結合で表せることと同値である（Proposition 2.1-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
