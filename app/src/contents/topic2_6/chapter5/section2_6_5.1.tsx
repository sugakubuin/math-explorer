import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UndeterminedCoefficients() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 4 で定数係数の斉次方程式は完全に解けるようになりました。Theorem 3.3-1 によれば、非斉次方程式 <InlineMath math="p(D)y = q(x)" /> を解くには、あとは特殊解を一つ見つければ十分です。Chapter 5 では特殊解を求める方法を三つ学びます。本節で扱う未定係数法は、右辺 <InlineMath math="q(x)" /> が多項式・指数関数・三角関数とその積のときに、特殊解の形を予想して係数を決める方法です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数関数の右辺</h2>

            <p>
                右辺が指数関数のときは、Proposition 4.1-1 の公式 <InlineMath math="p(D)e^{\mu x} = p(\mu)e^{\mu x}" /> がそのまま使えます。<InlineMath math="e^{\mu x}" /> に <InlineMath math="p(D)" /> を作用させても <InlineMath math="e^{\mu x}" /> の定数倍にしかならないので、特殊解も <InlineMath math="e^{\mu x}" /> の定数倍で探せばよいはずです。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (指数関数の右辺に対する特殊解)">
                <p><InlineMath math="\mu" /> を実数または複素数とし、<InlineMath math="p(\mu) \neq 0" /> とする。このとき</p>
                <BlockMath math="y_p = \frac{e^{\mu x}}{p(\mu)}" />
                <p className="mt-2">は <InlineMath math="p(D)y = e^{\mu x}" /> の特殊解である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 4.1-1（<InlineMath math="\mu" /> が複素数の場合は §4.3 で述べたとおり同じ証明が通用する）より <InlineMath math="p(D)e^{\mu x} = p(\mu)e^{\mu x}" /> である。<InlineMath math="p(D)" /> は線形なので、両辺を <InlineMath math="p(\mu) \neq 0" /> で割ると</p>
                <BlockMath math="p(D)\left(\frac{e^{\mu x}}{p(\mu)}\right) = \frac{p(\mu)e^{\mu x}}{p(\mu)} = e^{\mu x}" />
                <p className="mt-2">となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使えば、右辺が指数関数のときの特殊解は、特性多項式に値を代入するだけで求まります。
            </p>

            <ContentBox type="example" title="Example 5.1-1 (指数関数の右辺)">
                <p><InlineMath math="y'' - 3y' + 2y = e^{3x}" /> を考える。<InlineMath math="p(\lambda) = \lambda^2 - 3\lambda + 2" /> であり <InlineMath math="p(3) = 9 - 9 + 2 = 2 \neq 0" /> なので、特殊解は <InlineMath math="y_p = e^{3x}/2" /> である。斉次方程式の基本解系は <InlineMath math="\{e^x, e^{2x}\}" /> なので（Example 4.1-1）、一般解は</p>
                <BlockMath math="y = c_1e^x + c_2e^{2x} + \frac{1}{2}e^{3x}" />
                <p className="mt-2">である。</p>

            </ContentBox>

            <p>
                予想した形で特殊解が見つかったのは、指数関数を微分しても指数関数のままだからです。この考え方がどこまで使えるかを補足します。
            </p>

            <ContentBox type="remark" title="未定係数法が使える右辺">
                <p>未定係数法が使えるのは、右辺 <InlineMath math="q(x)" /> を何回微分しても、有限個の関数の線形結合の中に収まる場合です。多項式、<InlineMath math="e^{\mu x}" />、<InlineMath math="\cos\beta x" />、<InlineMath math="\sin\beta x" /> とそれらの積はこの性質をもちます。このとき <InlineMath math="p(D)" /> はその有限次元の関数空間を自分自身に写すので、特殊解をその空間の中で探すことができます。一方、<InlineMath math="\tan x" /> や <InlineMath math="1/x" /> を何回も微分すると、新しい形の関数が次々に現れるので、未定係数法は使えません。その場合は §5.3 の定数変化法を使います。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">未定係数法の規則</h2>

            <p>
                右辺が「多項式 × 指数関数」の場合に、特殊解の形を一般的に定めます。<InlineMath math="\mu" /> が特性根になっている場合には、仮定する形に <InlineMath math="x" /> のべきを掛ける修正が必要です。
            </p>

            <ContentBox type="theorem" title="Theorem 5.1-1 (未定係数法の規則)">
                <p><InlineMath math="P(x)" /> を <InlineMath math="d" /> 次の多項式、<InlineMath math="\mu" /> を実数または複素数とし、<InlineMath math="\mu" /> が特性多項式 <InlineMath math="p" /> の <InlineMath math="s" /> 重根であるとする（<InlineMath math="\mu" /> が根でなければ <InlineMath math="s = 0" />）。このとき、<InlineMath math="d" /> 次の多項式 <InlineMath math="Q(x)" /> で</p>
                <BlockMath math="y_p = x^sQ(x)e^{\mu x}" />
                <p className="mt-2">が <InlineMath math="p(D)y = P(x)e^{\mu x}" /> の特殊解になるものがただ一つ存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 4.2-1（複素数の <InlineMath math="\mu" /> でも成り立つ）より、多項式 <InlineMath math="Q" /> に対し</p>
                <BlockMath math="p(D)\bigl(x^sQ(x)e^{\mu x}\bigr) = e^{\mu x}p(D + \mu)\bigl(x^sQ(x)\bigr)" />
                <p className="mt-2">である。<InlineMath math="\mu" /> は <InlineMath math="p" /> のちょうど <InlineMath math="s" /> 重の根なので、<InlineMath math="p(\lambda + \mu) = \lambda^sr(\lambda)" />、<InlineMath math="r(0) \neq 0" /> をみたす多項式 <InlineMath math="r" /> がある。よって、示すべきことは <InlineMath math="r(D)D^s(x^sQ) = P" /> をみたす <InlineMath math="d" /> 次の多項式 <InlineMath math="Q" /> がただ一つ存在することである。</p>
                <p className="mt-2"><InlineMath math="d" /> 次以下の多項式全体を <InlineMath math="V_d" /> とする（<InlineMath math="d + 1" /> 次元のベクトル空間）。写像 <InlineMath math="A : V_d \to V_d" />、<InlineMath math="A(Q) = D^s(x^sQ)" /> は <InlineMath math="x^k" /> を</p>
                <BlockMath math="D^sx^{k+s} = \frac{(k+s)!}{k!}x^k" />
                <p className="mt-2">に写すので、基底 <InlineMath math="1, x, \ldots, x^d" /> に関して対角成分が 0 でない対角行列で表され、全単射である。写像 <InlineMath math="B : V_d \to V_d" />、<InlineMath math="B(R) = r(D)R" /> は、<InlineMath math="r(D) = r(0) + (D" /> を含む項<InlineMath math=")" /> であり <InlineMath math="D" /> は次数を下げるので、同じ基底に関して対角成分がすべて <InlineMath math="r(0) \neq 0" /> の三角行列で表され、全単射である。したがって <InlineMath math="B \circ A" /> は全単射であり、<InlineMath math="B(A(Q)) = P" /> をみたす <InlineMath math="Q \in V_d" /> がただ一つある。<InlineMath math="B \circ A" /> は <InlineMath math="d - 1" /> 次以下の多項式を <InlineMath math="d - 1" /> 次以下の多項式に写すので、<InlineMath math="P" /> が <InlineMath math="d" /> 次なら <InlineMath math="Q" /> もちょうど <InlineMath math="d" /> 次である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                右辺が <InlineMath math="P(x)e^{\alpha x}\cos\beta x" /> や <InlineMath math="P(x)e^{\alpha x}\sin\beta x" />（<InlineMath math="P" /> は実数係数）のときは、<InlineMath math="\mu = \alpha + i\beta" /> として複素数の右辺 <InlineMath math="P(x)e^{\mu x}" /> に対する特殊解 <InlineMath math="z" /> を求め、その実部または虚部をとります。<InlineMath math="p" /> の係数が実数なので <InlineMath math="p(D)(\operatorname{Re}z) = \operatorname{Re}(p(D)z)" /> となり、実部が <InlineMath math="\cos" /> の右辺の、虚部が <InlineMath math="\sin" /> の右辺の特殊解になるからです。実際の計算では、Theorem 5.1-1 の形を仮定して係数を比較します。
            </p>

            <ContentBox type="example" title="Example 5.1-2 (多項式 × 指数関数の右辺)">
                <p><InlineMath math="y'' - y' = x^2e^x" /> を考える。<InlineMath math="p(\lambda) = \lambda^2 - \lambda = \lambda(\lambda - 1)" /> であり、<InlineMath math="\mu = 1" /> は単根なので <InlineMath math="s = 1" />、<InlineMath math="d = 2" /> である。Theorem 5.1-1 より <InlineMath math="y_p = xe^x(Ax^2 + Bx + C)" /> と仮定する。<InlineMath math="u = Ax^3 + Bx^2 + Cx" /> とおくと、Lemma 4.2-1 より <InlineMath math="p(D)(ue^x) = e^xp(D + 1)u" /> であり</p>
                <BlockMath math="p(D + 1) = (D + 1)^2 - (D + 1) = D^2 + D" />
                <p className="mt-2">であるから、<InlineMath math="u'' + u' = x^2" /> を解けばよい。<InlineMath math="u' = 3Ax^2 + 2Bx + C" />、<InlineMath math="u'' = 6Ax + 2B" /> より</p>
                <BlockMath math="3Ax^2 + (6A + 2B)x + (2B + C) = x^2" />
                <p className="mt-2">となり、係数を比較して <InlineMath math="A = 1/3" />、<InlineMath math="B = -1" />、<InlineMath math="C = 2" /> を得る。よって <InlineMath math="y_p = e^x\left(\frac{x^3}{3} - x^2 + 2x\right)" /> である。</p>

            </ContentBox>

            <p>
                Example 5.1-2 では、<InlineMath math="x" /> を1回余分に掛けなければ係数を決められません。<InlineMath math="\mu" /> が特性根のときに <InlineMath math="x^s" /> が必要になる現象は、物理的には共鳴にあたります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">共鳴と重ね合わせ</h2>

            <p>
                右辺が三角関数の場合を、共鳴が起こる場合と起こらない場合で比べます。また右辺が和になっているときは、Theorem 3.1-1 (1) の線形性により、それぞれの項に対する特殊解を足せば十分です。
            </p>

            <ContentBox type="example" title="Example 5.1-3 (共鳴の場合)">
                <p><InlineMath math="y'' + y = \sin x" /> を考える。<InlineMath math="\sin x = \operatorname{Im}e^{ix}" /> であり、<InlineMath math="\mu = i" /> は <InlineMath math="p(\lambda) = \lambda^2 + 1" /> の単根なので <InlineMath math="s = 1" /> である。<InlineMath math="z = Axe^{ix}" /> とおき、<InlineMath math="z'' + z = e^{ix}" /> を解く。Lemma 4.2-1 より</p>
                <BlockMath math="\begin{aligned} p(D)(Axe^{ix}) &= e^{ix}\bigl((D + i)^2 + 1\bigr)(Ax) \\ &= e^{ix}(D^2 + 2iD)(Ax) = 2iAe^{ix} \end{aligned}" />
                <p className="mt-2">であるから <InlineMath math="A = 1/(2i) = -i/2" /> である。</p>
                <BlockMath math="z = -\frac{i}{2}x(\cos x + i\sin x) = \frac{x}{2}\sin x - \frac{i}{2}x\cos x" />
                <p className="mt-2">の虚部をとって、特殊解 <InlineMath math="y_p = -\frac{x}{2}\cos x" /> を得る。直接代入すると <InlineMath math="y_p'' = \sin x + \frac{x}{2}\cos x" /> であり、<InlineMath math="y_p'' + y_p = \sin x" /> となる。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-4 (共鳴しない場合)">
                <p><InlineMath math="y'' + 4y = 3\cos x" /> を考える。<InlineMath math="\mu = i" /> について <InlineMath math="p(i) = -1 + 4 = 3 \neq 0" /> なので <InlineMath math="s = 0" /> であり、Proposition 5.1-1 より <InlineMath math="z = 3e^{ix}/p(i) = e^{ix}" /> は <InlineMath math="z'' + 4z = 3e^{ix}" /> の解である。実部をとって <InlineMath math="y_p = \cos x" /> を得る。実際 <InlineMath math="-\cos x + 4\cos x = 3\cos x" /> である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.1-5 (右辺が和の場合)">
                <p><InlineMath math="y'' - y = x + e^{2x}" /> を考える。</p>
                <p className="mt-2">(1) 右辺 <InlineMath math="x" /> に対しては、<InlineMath math="\mu = 0" /> は <InlineMath math="p(\lambda) = \lambda^2 - 1" /> の根でないので <InlineMath math="y_1 = Ax + B" /> と仮定する。<InlineMath math="-Ax - B = x" /> より <InlineMath math="A = -1" />、<InlineMath math="B = 0" /> であり、<InlineMath math="y_1 = -x" /> である。</p>
                <p className="mt-2">(2) 右辺 <InlineMath math="e^{2x}" /> に対しては、<InlineMath math="p(2) = 3" /> より <InlineMath math="y_2 = e^{2x}/3" /> である。</p>
                <p className="mt-2">線形性より <InlineMath math="y_p = y_1 + y_2 = -x + \frac{1}{3}e^{2x}" /> が特殊解であり、一般解は <InlineMath math="y = c_1e^x + c_2e^{-x} - x + \frac{1}{3}e^{2x}" /> である。</p>

            </ContentBox>

            <p>
                Example 5.1-3 と Example 5.1-4 の違いは、外力の角振動数が固有の角振動数に一致するかどうかです。この違いが物理的に何を意味するかを述べておきます。
            </p>

            <ContentBox type="remark" title="共鳴の危険性">
                <p>Example 5.1-3 の特殊解 <InlineMath math="-\frac{x}{2}\cos x" /> は、振幅が <InlineMath math="x" /> に比例して限りなく大きくなります。抵抗のない振動系に固有振動数と同じ振動数の外力を加え続けると、振動がどこまでも大きくなるということです。これを共鳴（resonance）といいます。実際の系には抵抗があるので振幅は無限大にはなりませんが、非常に大きくなりえます。建物や橋、機械の設計では、固有振動数が地震や風、回転部分の振動数と一致しないように注意が払われます。一方、ラジオの同調回路のように、共鳴を利用して特定の周波数の信号だけを取り出す技術もあります。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「未定係数法」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §5.2 では「微分演算子法」を扱います。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="p(\mu) \neq 0" /> ならば <InlineMath math="e^{\mu x}/p(\mu)" /> が <InlineMath math="p(D)y = e^{\mu x}" /> の特殊解である（Proposition 5.1-1）。</li>
                    <li>右辺が <InlineMath math="P(x)e^{\mu x}" />（<InlineMath math="P" /> は <InlineMath math="d" /> 次）で <InlineMath math="\mu" /> が <InlineMath math="s" /> 重の特性根なら、<InlineMath math="x^sQ(x)e^{\mu x}" />（<InlineMath math="Q" /> は <InlineMath math="d" /> 次）の形の特殊解がある（Theorem 5.1-1）。</li>
                    <li>三角関数の右辺は、複素指数関数の右辺に対する特殊解の実部または虚部として扱える。</li>
                    <li>右辺の振動数が特性根に一致すると <InlineMath math="x" /> を掛けた特殊解が現れ、振幅が増大する共鳴が起こる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
