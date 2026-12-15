import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BinaryQuadraticForms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">どの整数が <InlineMath math="x^2 + y^2" /> の形に書けるでしょうか。<InlineMath math="x^2 + 2y^2" /> や <InlineMath math="x^2 + x y + y^2" /> ならどうでしょうか。このような問題は、フェルマー以来、整数論の中心的な話題でした。ラグランジュとガウスは、個々の式ではなく、二次式の全体を変数変換で分類するという考え方で、統一的に扱いました。</p>

            <p className="leading-relaxed">この章では、その理論の基礎を作り、平方和の定理を導きます。この節では、分類の基準となる判別式と同値を定めます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">二次形式と判別式</h2>

            <p className="leading-relaxed">扱う対象は、次の形の2変数の式です。</p>

            <ContentBox type="definition" title="Definition 6.1-1 (二元二次形式)">
                <p>整数 <InlineMath math="a, b, c" /> に対する <InlineMath math="f(x,y) = a x^2 + b x y + c y^2" /> を<b>二元二次形式</b>（binary quadratic form）という。<InlineMath math="(a, b, c)" /> とも書く。次の値を<b>判別式</b>（discriminant）という。</p>
                <BlockMath math="D = b^2 - 4 a c" />
                <p className="mt-2"><InlineMath math="\gcd(a,b,c) = 1" /> の形式を原始的という。整数 <InlineMath math="x, y" /> で <InlineMath math="f(x,y) = m" /> となるとき <InlineMath math="f" /> は <InlineMath math="m" /> を<b>表現する</b>といい、<InlineMath math="\gcd(x,y) = 1" /> でとれるとき真に表現するという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.1-1 (2つの形式)">
                <p><InlineMath math="x^2 + y^2" /> は <InlineMath math="(1, 0, 1)" /> で <InlineMath math="D = -4" /> である。<InlineMath math="5 = 1^2 + 2^2" /> を真に表現する。<InlineMath math="x^2 + x y + y^2" /> は <InlineMath math="D = -3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">判別式の値には制限があり、符号によって形式の性質が大きく変わります。</p>

            <ContentBox type="proposition" title="Proposition 6.1-1 (判別式の性質)">
                <p>(1) <InlineMath math="D \equiv 0, 1 \pmod 4" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="D < 0" /> かつ <InlineMath math="a > 0" /> ならば、<InlineMath math="(x,y) \neq (0,0)" /> で <InlineMath math="f(x,y) > 0" /> である。このような形式を<b>正定値</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="D \equiv b^2 \pmod 4" /> である。</p>
                <p className="mt-2">(2) 次の平方完成による。</p>
                <BlockMath math="4 a f(x,y) = (2 a x + b y)^2 - D y^2" />
                <p className="mt-2">右辺は非負で、<InlineMath math="0" /> になるのは <InlineMath math="y = 0" /> かつ <InlineMath math="2ax = 0" /> のときに限る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">平方完成の式は、正定値かどうかの判定だけでなく、ある値以下をとる整数の組を数え上げるときにも使えます。例えば <InlineMath math="f(x,y) \leq N" /> ならば <InlineMath math="|D| y^2 \leq 4 a N" /> なので、<InlineMath math="y" /> の候補は有限個です。判別式の符号が違うと何が起こるかを、例で比べます。</p>

            <ContentBox type="example" title="Example 6.1-2 (平方完成の確認)">
                <p><InlineMath math="x^2 + x y + y^2" /> では <InlineMath math="4 f = (2x + y)^2 + 3 y^2" /> となり、<InlineMath math="(0,0)" /> 以外で正である。一方 <InlineMath math="x^2 - 2 y^2" /> は <InlineMath math="D = 8 > 0" /> で、正にも負にもなる。</p>
            </ContentBox>

            <p className="leading-relaxed">以下では、主に正定値の形式を扱います。正定値なら、決まった値以下の値をとる整数の組が有限個しかないので、数え上げの議論ができます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">SL2による同値</h2>

            <p className="leading-relaxed">変数を整数の係数で可逆に取り替えると、式の見かけは変わっても、表現する整数は変わりません。</p>

            <ContentBox type="definition" title="Definition 6.1-2 (同値な形式)">
                <p><InlineMath math="p s - q r = 1" /> を満たす整数 <InlineMath math="p, q, r, s" /> によって</p>
                <BlockMath math="g(x,y) = f(px + qy, rx + sy)" />
                <p className="mt-2">となるとき、<InlineMath math="f" /> と <InlineMath math="g" /> は<b>同値</b>（正に同値、proper equivalence）であるという。</p>
            </ContentBox>

            <p className="leading-relaxed">このような変換の全体は、行列式 <InlineMath math="1" /> の整数行列の群 <InlineMath math="SL_2(\mathbb{Z})" /> です。</p>

            <ContentBox type="example" title="Example 6.1-3 (同値な形式の例)">
                <p><InlineMath math="f = x^2 + y^2" /> で <InlineMath math="x" /> を <InlineMath math="x + y" /> に置き換えると <InlineMath math="g = x^2 + 2 x y + 2 y^2" /> になる。<InlineMath math="g(1, -1) = 1" /> で、<InlineMath math="g" /> も <InlineMath math="1" /> を表現し、判別式は <InlineMath math="-4" /> のままである。</p>
            </ContentBox>

            <p className="leading-relaxed">同値な形式は、整数論の目で見れば同じものです。次の命題がそれを保証します。</p>

            <ContentBox type="proposition" title="Proposition 6.1-2 (同値で保たれる性質)">
                <p>同値は同値関係であり、同値な形式は、同じ判別式をもち、同じ整数の集合を表現し、真に表現する整数の集合も同じである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>形式に対称行列 <InlineMath math="M" />（対角成分 <InlineMath math="a, c" />、他は <InlineMath math="b/2" />）を対応させると、変換は行列 <InlineMath math="A" /> により <InlineMath math="M" /> を <InlineMath math="A^{T} M A" /> に移す。<InlineMath math="A^{-1}" /> も整数行列で行列式 <InlineMath math="1" />、合成も同様だから、同値関係である。<InlineMath math="\det (A^{T} M A) = \det M = -D/4" /> より判別式は等しい。<InlineMath math="A" /> は整数の組の全単射で、最大公約数を保つので、表現する整数は一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の要点は、変数変換を行列の言葉に直すことにあります。変換の行列を <InlineMath math="A" /> とすれば、新しい形式の行列は <InlineMath math="A^{T} M A" /> で、行列式は <InlineMath math="(\det A)^2" /> 倍になるだけです。具体的な2つの形式で確かめます。</p>

            <ContentBox type="example" title="Example 6.1-4 (行列式の確認)">
                <p><InlineMath math="(1, 2, 2)" /> の判別式は <InlineMath math="4 - 8 = -4" /> で、<InlineMath math="(1, 0, 1)" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">整数が表現できるかどうかは、その整数を先頭の係数にもつ形式があるかどうかに言い換えられます。</p>

            <ContentBox type="proposition" title="Proposition 6.1-3 (真の表現と先頭係数)">
                <p>(1) <InlineMath math="f" /> が <InlineMath math="m" /> を真に表現することと、<InlineMath math="f" /> が先頭の係数が <InlineMath math="m" /> の形式に同値であることは、同値である。</p>
                <p className="mt-2">(2) <InlineMath math="m \neq 0" /> が判別式 <InlineMath math="D" /> のある形式で真に表現されることと、<InlineMath math="D \equiv b^2 \pmod{4|m|}" /> となる整数 <InlineMath math="b" /> があることは、同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f(p, r) = m" />、<InlineMath math="\gcd(p,r) = 1" /> とする。<InlineMath math="ps - qr = 1" /> となる <InlineMath math="q, s" /> をとると、変換後の <InlineMath math="x^2" /> の係数は <InlineMath math="f(p,r) = m" /> である。逆は、<InlineMath math="x^2" /> の係数が <InlineMath math="m" /> の形式が <InlineMath math="(1,0)" /> で <InlineMath math="m" /> を表現することによる。</p>
                <p className="mt-2">(2) 形式 <InlineMath math="(m, b, c)" /> の判別式は <InlineMath math="b^2 - 4mc" /> だから、(1) より必要性が従う。逆に <InlineMath math="b^2 - D = 4mc" /> となる <InlineMath math="c" /> があれば、<InlineMath math="(m, b, c)" /> が <InlineMath math="m" /> を表現する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">(1) の証明で使ったのは、互いに素な2つの整数を、行列式1の行列の第1列にできるという事実です。これはベズーの等式そのものです。(2) は、表現の問題を合同式の問題に翻訳しているので、平方剰余の相互法則がそのまま使えます。</p>

            <ContentBox type="example" title="Example 6.1-5 (判定の例)">
                <p><InlineMath math="D = -4" />、<InlineMath math="m = 13" /> では <InlineMath math="b = 10" /> が <InlineMath math="100 \equiv -4 \pmod{52}" /> を満たす。形式 <InlineMath math="(13, 10, 2)" /> は判別式 <InlineMath math="-4" /> をもち、<InlineMath math="13" /> を表現する。</p>
            </ContentBox>

            <p className="leading-relaxed">(2) により、表現の問題は平方剰余の問題になりました。どの形式が表現するかを知るには、同じ判別式の形式の分類が必要です。</p>

            <ContentBox type="remark" title="ガウスの合成">
                <p>ガウスは、同じ判別式の原始的な形式の同値類に、合成という演算を定め、有限アーベル群になることを示しました。これは、現代の言葉では二次体のイデアル類群にあたります。</p>
            </ContentBox>

            <p className="leading-relaxed">次の節では、判別式を固定したときの同値類を、具体的に数え上げる方法を作ります。これがあれば、(2) で存在が分かった形式が、どの形式と同値なのかを決定できます。</p>

            <ContentBox type="note" title="§6.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>二元二次形式の判別式は <InlineMath math="b^2 - 4ac" /> で、<InlineMath math="0" /> か <InlineMath math="1" /> に4を法として合同である。</li>
                    <li><InlineMath math="SL_2(\mathbb{Z})" /> の変換で同値な形式は、同じ整数を表現する。</li>
                    <li><InlineMath math="m" /> がある形式で真に表現されることは、<InlineMath math="D" /> が法 <InlineMath math="4|m|" /> で平方になることと同じである。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
