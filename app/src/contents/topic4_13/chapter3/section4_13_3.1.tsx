import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ProjectiveSpace() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">アフィン平面では、2 本の直線は平行でなければ 1 点で交わります。平行な場合だけが例外です。同じように、多くの幾何の定理には「平行な場合を除く」「無限遠に逃げる場合を除く」という但し書きが付きます。</p>

            <p className="leading-relaxed">この例外をなくすために、直線の向きごとに 1 つずつ「無限遠点」を付け加えます。こうして得られる空間が射影空間です。画家の遠近法で、平行な線路が地平線の 1 点に集まって見えることを、数学にしたものと考えてください。</p>

            <p className="leading-relaxed">この章では、射影空間の中の図形を扱う方法と、アフィンの理論との行き来を整えます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影空間</h2>

            <ContentBox type="definition" title="Definition 3.1-1 (射影空間)">
                <p><InlineMath math="k^{n+1} \setminus \{ 0 \}" /> の元を、<InlineMath math="0" /> でない定数倍を同一視して得られる集合を <InlineMath math="n" /> 次元<b>射影空間</b>といい、<InlineMath math="\mathbb{P}^n" /> と書く。<InlineMath math="(a_0, \ldots, a_n)" /> の類を <InlineMath math="[a_0 : \cdots : a_n]" /> と書き、<b>同次座標</b>（<b>斉次座標</b>）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (射影直線と射影平面)">
                <p><InlineMath math="\mathbb{P}^1" /> の点は、<InlineMath math="[1 : t]" />（<InlineMath math="t \in k" />）と <InlineMath math="[0 : 1]" /> である。<InlineMath math="\mathbb{P}^1" /> は直線に無限遠点を 1 つ加えたものである。<InlineMath math="[2 : 4]" /> と <InlineMath math="[1 : 2]" /> は同じ点である。</p>
            </ContentBox>

            <p className="leading-relaxed">アフィン平面を空間の高さ <InlineMath math="1" /> の平面に置くと、その上の点は、原点とその点を結ぶ直線で表せます。平面に平行な直線は平面と交わらず、これが無限遠点にあたります。そこで射影空間の点を、原点を通る直線そのものとして定義します。</p>

            <p className="leading-relaxed">直線上の <InlineMath math="0" /> でない点はどれも同じ直線を定めるので、座標は定数倍を除いてしか定まらないことに注意します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アフィン開被覆</h2>

            <p className="leading-relaxed">定義だけでは、射影空間の上で微分や方程式の計算をする方法が見えません。しかし、ある座標が <InlineMath math="0" /> でない部分では、その座標を <InlineMath math="1" /> にそろえられ、残りの座標が通常のアフィン座標になります。射影空間は、こうした <InlineMath math="n + 1" /> 枚のアフィン空間を貼り合わせたものです。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (標準的なアフィン被覆)">
                <p><InlineMath math="U_i = \{ [a_0 : \cdots : a_n] \mid a_i \neq 0 \}" /> とする。<InlineMath math="\mathbb{P}^n = U_0 \cup \cdots \cup U_n" /> で、次の写像は全単射である。</p>
                <BlockMath math="\begin{aligned} U_i &\to \mathbb{A}^n, \\ [a] &\mapsto \Big( \frac{a_0}{a_i}, \ldots, \widehat{\tfrac{a_i}{a_i}}, \ldots, \frac{a_n}{a_i} \Big) \end{aligned}" />
                <p className="mt-2">ここで <InlineMath math="\widehat{\ }" /> はその成分を除くことを表す。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標の比は定数倍で変わらないので、写像は定まる。逆写像は、<InlineMath math="i" /> 番目に <InlineMath math="1" /> を挿入して同次座標にする写像である。どの点も少なくとも 1 つの座標が <InlineMath math="0" /> でないので、<InlineMath math="U_i" /> が全体を覆う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">このうち 1 枚の <InlineMath math="U_0" /> を普段のアフィン空間とみなすと、その外側は <InlineMath math="x_0 = 0" /> の点の全体で、次元が 1 つ低い射影空間になります。これが、無限遠にある点の集まりです。平面の場合を見てみます。</p>

            <ContentBox type="example" title="Example 3.1-2 (無限遠直線)">
                <p><InlineMath math="\mathbb{P}^2" /> で <InlineMath math="U_0" /> の外は <InlineMath math="\{ [0 : x : y] \}" /> で、<InlineMath math="\mathbb{P}^1" /> と同じ形の<b>無限遠直線</b>である。直線 <InlineMath math="y = m x + c" /> は <InlineMath math="U_0" /> の外で点 <InlineMath math="[0 : 1 : m]" /> に近づく。平行な直線はこの点で交わる。</p>
            </ContentBox>

            <p className="leading-relaxed">無限遠直線の 1 点は、平面内の直線の向きに対応します。同じ向きの直線は、同じ無限遠点を通ります。次の例は、平行線が無限遠で交わる様子を式で確かめたものです。</p>

            <ContentBox type="example" title="Example 3.1-3 (平行な直線の交点)">
                <p><InlineMath math="y = x" /> と <InlineMath math="y = x + 1" /> を同次化すると、<InlineMath math="Y = X" /> と <InlineMath math="Y = X + Z" />（<InlineMath math="x = X/Z" />、<InlineMath math="y = Y/Z" />）である。共通解は <InlineMath math="Z = 0" />、<InlineMath math="Y = X" /> で、点 <InlineMath math="[1 : 1 : 0]" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">座標を斉次にするだけで、平行かどうかの場合分けが消えました。射影空間では、多くの定理がこのように場合分けなしに述べられます。第5章のベズーの定理はその代表です。歴史的な背景にも触れておきます。</p>

            <ContentBox type="remark" title="射影幾何の起源">
                <p>射影幾何は、絵画の透視図法から生まれました。平行な線路が地平線の 1 点に集まって見える様子が、無限遠点を加える考えに対応します。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、射影空間を定義し、アフィン空間の貼り合わせとして見る方法を学びました。次の節では、射影空間の中で方程式が定める図形を調べます。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{P}^n" /> は、<InlineMath math="k^{n+1} \setminus \{0\}" /> を定数倍で同一視した集合である。</li>
                    <li><InlineMath math="n+1" /> 個のアフィン空間 <InlineMath math="U_i" /> で覆われる。</li>
                    <li><InlineMath math="U_0" /> の外は無限遠の点で、<InlineMath math="\mathbb{P}^{n-1}" /> と同じ形である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
