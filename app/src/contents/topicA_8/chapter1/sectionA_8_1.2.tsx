import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MultivariateDivision() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">一変数の多項式環 <InlineMath math="K[x]" /> では、多項式 <InlineMath math="f" /> を <InlineMath math="g" /> で割って、商と余りを求めることができました。余りの次数が <InlineMath math="g" /> の次数より小さい、という条件で、商と余りが一意に決まります。ここから、<InlineMath math="f" /> が <InlineMath math="g" /> の倍数であることと、余りが 0 であることが同値になり、イデアル <InlineMath math="\langle g \rangle" /> に属するかどうかが、割り算で判定できました。</p>

            <p className="leading-relaxed">この節では、前の節で定めた単項式順序を使って、多変数の多項式を、複数の多項式 <InlineMath math="f_1, \ldots, f_s" /> で同時に割る方法を作ります。割り算アルゴリズムは一変数の場合と同じように働き、商と余りを返します。ところが、余りが割る順序に依存して変わり、余りが 0 でなくてもイデアルに属することがあります。これが、次の章でグレブナー基底を導入する動機になります。この節を通じて、単項式順序を 1 つ固定し、<InlineMath math="F = (f_1, \ldots, f_s)" /> は 0 でない多項式の順序つきの組とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">割り算アルゴリズム</h2>

            <p className="leading-relaxed">一変数の割り算の余りは、「これ以上割れない」多項式でした。多変数でも、これ以上先頭項で割れない状態を、次のように定めます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (簡約された多項式)">
                <p>多項式 <InlineMath math="r" /> が <InlineMath math="F = (f_1, \ldots, f_s)" /> に関して<b>簡約されている（reduced）</b>とは、<InlineMath math="r" /> のどの項も、どの <InlineMath math="\mathrm{LT}(f_i)" /> でも割り切れないことをいう。ただし、<InlineMath math="r = 0" /> も簡約されているとみなす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (簡約されている多項式とそうでない多項式)">
                <p><InlineMath math="F = (xy - 1,\ y^2 - 1)" /> で、辞書式順序 <InlineMath math="x > y" /> を使う。先頭単項式は <InlineMath math="xy" /> と <InlineMath math="y^2" /> である。<InlineMath math="x + y + 1" /> の 3 つの項 <InlineMath math="x, y, 1" /> は、どちらの先頭単項式でも割り切れないので、<InlineMath math="F" /> に関して簡約されている。一方、<InlineMath math="x^2 y + 1" /> の項 <InlineMath math="x^2 y" /> は <InlineMath math="xy" /> で割り切れるので、簡約されていない。</p>
            </ContentBox>

            <p className="leading-relaxed">割り算アルゴリズムは、現在の多項式の先頭項が、どれかの <InlineMath math="\mathrm{LT}(f_i)" /> で割り切れるなら、その先頭項を <InlineMath math="f_i" /> の倍数を引いて消します。どれでも割り切れないなら、その先頭項を余りに回して、先へ進みます。この操作を繰り返すと、多項式がなくなります。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (多変数の割り算アルゴリズム)">
                <p>任意の <InlineMath math="f \in K[x_1, \ldots, x_n]" /> に対して、</p>
                <BlockMath math="f = q_1 f_1 + \cdots + q_s f_s + r" />
                <p>を満たす多項式 <InlineMath math="q_1, \ldots, q_s, r" /> が存在して、<InlineMath math="r" /> は <InlineMath math="F" /> に関して簡約されており、<InlineMath math="q_i f_i \ne 0" /> のすべての <InlineMath math="i" /> について <InlineMath math="\mathrm{multideg}(q_i f_i) \le \mathrm{multideg}(f)" /> である。<InlineMath math="r" /> を、<InlineMath math="f" /> を <InlineMath math="F" /> で割った<b>余り</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次のアルゴリズムを実行する。最初に <InlineMath math="p = f" />、<InlineMath math="q_1 = \cdots = q_s = 0" />、<InlineMath math="r = 0" /> とおく。<InlineMath math="p \ne 0" /> である限り、次を繰り返す。</p>
                <p className="mt-2">(a) <InlineMath math="\mathrm{LT}(f_i)" /> が <InlineMath math="\mathrm{LT}(p)" /> を割り切る <InlineMath math="i" /> があれば、そのうち最小の <InlineMath math="i" /> を取り、<InlineMath math="q_i" /> に <InlineMath math="\mathrm{LT}(p)/\mathrm{LT}(f_i)" /> を加え、<InlineMath math="p" /> から <InlineMath math="(\mathrm{LT}(p)/\mathrm{LT}(f_i))\,f_i" /> を引く。</p>
                <p className="mt-2">(b) そのような <InlineMath math="i" /> がなければ、<InlineMath math="r" /> に <InlineMath math="\mathrm{LT}(p)" /> を加え、<InlineMath math="p" /> から <InlineMath math="\mathrm{LT}(p)" /> を引く。</p>
                <p className="mt-2">どちらの操作でも、<InlineMath math="f = q_1 f_1 + \cdots + q_s f_s + p + r" /> が保たれる。(a) では <InlineMath math="p" /> の先頭項が打ち消され、残りの項はどれも、Proposition 1.1-1 によって元の先頭単項式より真に小さい。(b) でも、先頭項を取り除くので、残りは真に小さい。したがって、<InlineMath math="p" /> の多重次数は、操作のたびに真に減る。単項式順序は整列順序なので、真に減り続ける無限列は存在せず、有限回で <InlineMath math="p = 0" /> になって停止する。</p>
                <p className="mt-2">停止したとき、<InlineMath math="r" /> に加えられた項は (b) の項だけで、どれもどの <InlineMath math="\mathrm{LT}(f_i)" /> でも割り切れないので、<InlineMath math="r" /> は簡約されている。また (a) で <InlineMath math="q_i" /> に加えた項 <InlineMath math="c x^\gamma" /> は、そのときの <InlineMath math="p" /> について <InlineMath math="c x^\gamma f_i" /> の先頭項が <InlineMath math="\mathrm{LT}(p)" /> に一致するので、<InlineMath math="\mathrm{multideg}(c x^\gamma f_i) = \mathrm{multideg}(p) \le \mathrm{multideg}(f)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で、アルゴリズムを最初から最後まで追ってみましょう。各ステップで、先頭項を消すのか、余りに回すのかを確かめます。</p>

            <ContentBox type="example" title="Example 1.2-2 (多変数の割り算の実行)">
                <p><InlineMath math="f = x^2 y + x y^2 + y^2" /> を <InlineMath math="F = (f_1, f_2) = (xy - 1,\ y^2 - 1)" /> で、辞書式順序 <InlineMath math="x > y" /> で割る。</p>
                <p className="mt-2">(1) <InlineMath math="\mathrm{LT}(p) = x^2 y" /> は <InlineMath math="xy" /> で割り切れるので、<InlineMath math="q_1" /> に <InlineMath math="x" /> を加え、<InlineMath math="p" /> から <InlineMath math="x(xy - 1)" /> を引く。<InlineMath math="p = x y^2 + y^2 + x" /> となる。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{LT}(p) = x y^2" /> も <InlineMath math="xy" /> で割り切れるので、<InlineMath math="q_1" /> に <InlineMath math="y" /> を加え、<InlineMath math="y(xy - 1)" /> を引く。<InlineMath math="p = y^2 + x + y" /> となる。</p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{LT}(p) = x" /> は <InlineMath math="xy" /> でも <InlineMath math="y^2" /> でも割り切れないので、<InlineMath math="r" /> に <InlineMath math="x" /> を移す。<InlineMath math="p = y^2 + y" /> となる。</p>
                <p className="mt-2">(4) <InlineMath math="\mathrm{LT}(p) = y^2" /> は <InlineMath math="y^2" /> で割り切れるので、<InlineMath math="q_2" /> に <InlineMath math="1" /> を加え、<InlineMath math="p" /> から <InlineMath math="y^2 - 1" /> を引く。<InlineMath math="p = y + 1" /> となる。</p>
                <p className="mt-2">(5) 残りの <InlineMath math="y" /> と <InlineMath math="1" /> は割り切れないので、順に <InlineMath math="r" /> に移して終わる。結果は</p>
                <BlockMath math="\begin{aligned} f &= (x + y)(xy - 1) \\ &\quad + 1 \cdot (y^2 - 1) + (x + y + 1) \end{aligned}" />
                <p>で、商は <InlineMath math="q_1 = x + y" />、<InlineMath math="q_2 = 1" />、余りは <InlineMath math="r = x + y + 1" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">余りの非一意性</h2>

            <p className="leading-relaxed">一変数では、商と余りは一意に決まりました。多変数では、そうなりません。割る多項式の並べ方を変えると、余りが変わることがあります。上の例で、<InlineMath math="f_1" /> と <InlineMath math="f_2" /> の順序を入れ替えてみましょう。</p>

            <ContentBox type="example" title="Example 1.2-3 (割る順序を変えると余りが変わる)">
                <p>Example 1.2-2 と同じ <InlineMath math="f" /> を、順序を入れ替えた <InlineMath math="F' = (y^2 - 1,\ xy - 1)" /> で割る。<InlineMath math="\mathrm{LT}(p) = x^2 y" /> は <InlineMath math="y^2" /> では割り切れず、<InlineMath math="xy" /> で割り切れるので、<InlineMath math="q_2" /> に <InlineMath math="x" /> を加える。<InlineMath math="p = x y^2 + y^2 + x" /> となる。次に <InlineMath math="\mathrm{LT}(p) = xy^2" /> は <InlineMath math="y^2" /> で割り切れるので、<InlineMath math="q_1" /> に <InlineMath math="x" /> を加え、<InlineMath math="p = y^2 + 2x" /> となる。<InlineMath math="2x" /> は余りに移り、<InlineMath math="y^2" /> は <InlineMath math="q_1" /> に <InlineMath math="1" /> を加えて <InlineMath math="p = 1" /> となり、<InlineMath math="1" /> も余りに移る。結果は</p>
                <BlockMath math="\begin{aligned} f &= (x + 1)(y^2 - 1) \\ &\quad + x (xy - 1) + (2x + 1) \end{aligned}" />
                <p>で、余りは <InlineMath math="2x + 1" /> である。Example 1.2-2 の余り <InlineMath math="x + y + 1" /> とは一致しない。</p>
            </ContentBox>

            <p className="leading-relaxed">余りが一意でなくても、余りが 0 になるなら、<InlineMath math="f" /> がイデアルに属することは分かります。割り算の式がそのまま、<InlineMath math="f_1, \ldots, f_s" /> による表示を与えるからです。</p>

            <ContentBox type="proposition" title="Proposition 1.2-1 (余りが 0 ならばイデアルに属する)">
                <p><InlineMath math="f" /> を <InlineMath math="F" /> で割った余りが 0 ならば、<InlineMath math="f \in \langle f_1, \ldots, f_s \rangle" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>割り算の式で <InlineMath math="r = 0" /> なので、<InlineMath math="f = q_1 f_1 + \cdots + q_s f_s" /> である。これは、<InlineMath math="f" /> が <InlineMath math="f_1, \ldots, f_s" /> の多項式係数の一次結合であることを表し、<InlineMath math="f \in \langle f_1, \ldots, f_s \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題の逆は成り立ちません。イデアルに属するのに、余りが 0 にならない例があります。割り算アルゴリズムだけでは、所属問題が解けないということです。</p>

            <ContentBox type="example" title="Example 1.2-4 (イデアルに属するが余りが 0 でない例)">
                <p><InlineMath math="f = xy^2 - x" /> は、<InlineMath math="f = x (y^2 - 1)" /> と書けるので、<InlineMath math="\langle xy - 1,\ y^2 - 1 \rangle" /> に属する。ところが、<InlineMath math="F = (xy - 1,\ y^2 - 1)" /> で割ると、<InlineMath math="\mathrm{LT}(f) = x y^2" /> は <InlineMath math="xy" /> で割り切れるので、<InlineMath math="q_1 = y" /> を加えて <InlineMath math="p = f - y(xy - 1) = -x + y" /> となる。この先頭項 <InlineMath math="-x" /> は割り切れないので余りに移り、続けて <InlineMath math="y" /> も余りに移る。余りは <InlineMath math="r = y - x" /> で、0 ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">一変数で、割る多項式が 1 つのときは、この問題は起こりません。割り算の商と余りが一意に決まるからです。</p>

            <ContentBox type="proposition" title="Proposition 1.2-2 (一変数で 1 つの多項式で割る場合)">
                <p><InlineMath math="n = 1" /> で、0 でない <InlineMath math="g \in K[x]" /> を 1 つだけ使うとき、<InlineMath math="f \in \langle g \rangle" /> であることと、<InlineMath math="f" /> を <InlineMath math="g" /> で割った余りが 0 であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>余りが 0 なら、Proposition 1.2-1 によって <InlineMath math="f \in \langle g \rangle" /> である。逆に <InlineMath math="f \in \langle g \rangle" /> なら、ある <InlineMath math="h" /> で <InlineMath math="f = hg + 0" /> と書ける。余りの次数が <InlineMath math="\deg g" /> より小さい割り算の式は、3-9 環論 の Theorem 4.1-2 によって、商と余りの組がただ 1 つに決まる。したがって、割り算アルゴリズムの余りも 0 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この命題は、割る多項式が複数あるとき、あるいは変数が複数あるときには成り立たない、ということを、上の Example 1.2-4 が示しています。次の備考で、この事情と次章への道筋をまとめます。</p>

            <ContentBox type="remark" title="Remark (余りの非一意性が問う問題)">
                <p>Example 1.2-4 のような現象が起こるのは、<InlineMath math="f_1, \ldots, f_s" /> の先頭項だけでは、イデアル <InlineMath math="\langle f_1, \ldots, f_s \rangle" /> の元の先頭項をすべて捉えられないからです。たとえば <InlineMath math="y^2 - 1" /> と <InlineMath math="xy - 1" /> から、<InlineMath math="y \cdot (xy - 1) - x(y^2 - 1) = x - y" /> という、先頭項が <InlineMath math="x" /> の元が作れますが、<InlineMath math="x" /> は <InlineMath math="xy" /> でも <InlineMath math="y^2" /> でも割り切れません。そこで、生成元を取り替えて、イデアルのすべての元の先頭項が、基底の先頭項で割り切れるようにしたい、という問題が生じます。これを解決するのが、第 2 章のグレブナー基底です。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、先頭項どうしの関係を調べる準備として、単項式だけで生成されるイデアルを調べます。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>多項式 <InlineMath math="f" /> を <InlineMath math="F = (f_1, \ldots, f_s)" /> で割ると、<InlineMath math="f = \sum q_i f_i + r" /> で、余り <InlineMath math="r" /> は簡約されており、<InlineMath math="\mathrm{multideg}(q_i f_i) \le \mathrm{multideg}(f)" /> である。</li>
                    <li>停止性は、単項式順序の整列性から従う。</li>
                    <li>余りが 0 ならば <InlineMath math="f \in \langle F \rangle" /> だが、逆は一般には成り立たない。</li>
                    <li>余りは、割る多項式の順序によって変わることがある。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
