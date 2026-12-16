import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function SubstitutionIntegration() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                基本積分公式や線形性だけでは計算できない複雑な積分は多く存在します。
                積分の2大テクニックの1つが<strong>置換積分 (Integration by Substitution)</strong> です。
                これは、微分の「合成関数の連鎖律」を逆から読んだものに相当し、変数を見やすい形に置き換えて積分を実行する手法です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 不定積分の置換積分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">不定積分の置換積分</h2>

            <p>
                被積分関数の中に「ある関数 <InlineMath math="g(x)" />」とその「導関数 <InlineMath math="g'(x)" />」がペアで見つかるときに特に有効です。
            </p>

            <p className="leading-relaxed">合成関数を微分すると、外側の導関数に内側の導関数が掛かった形になりました。したがって、被積分関数がこの形をしていれば、逆にたどって原始関数が分かります。置換積分は、この読み替えを、変数の置き換えという操作として整理したものです。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 （置換積分の公式）">
                <p>
                    <InlineMath math="f(x)" /> を区間 <InlineMath math="I" /> で連続な関数とし、<InlineMath math="x = g(t)" /> を、値が <InlineMath math="I" /> に入る微分可能な関数とする。このとき、次が成り立つ。
                </p>
                <BlockMath math="\int f(x) \, dx = \int f(g(t)) g'(t) \, dt" />
                <p>
                    ここで等式は、左辺の原始関数に <InlineMath math="x = g(t)" /> を代入したものが、右辺の原始関数になるという意味である。
                    逆向きに読めば、<InlineMath math="t = g(x)" /> とおいて
                </p>
                <BlockMath math="\int f(g(x))g'(x)\,dx = \int f(t)\,dt" />
                <p>と計算できる（右辺の原始関数に <InlineMath math="t = g(x)" /> を代入する）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f" /> の原始関数の1つを <InlineMath math="F" /> とする（<InlineMath math="F' = f" />）。
                    合成関数 <InlineMath math="F(g(t))" /> を連鎖律（Theorem 2.3-1）で <InlineMath math="t" /> について微分すると
                </p>
                <BlockMath math="\begin{aligned} \frac{d}{dt} \Big[ F(g(t)) \Big] &= F'(g(t)) \cdot g'(t) \\ &= f(g(t)) g'(t) \end{aligned}" />
                <p>
                    となる。よって、<InlineMath math="F(g(t))" /> は <InlineMath math="f(g(t))g'(t)" /> の（<InlineMath math="t" /> に関する）原始関数であり、公式が成り立つ。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">公式をそのまま使うのは、慣れないうちは間違えやすいものです。実際の計算では、次のような覚え方が便利です。</p>

            <ContentBox type="remark" title="形式的な dx, dt の扱い">
                <p>
                    置換積分では、微分の記法を分数の様に扱う「形式的な計算」が非常に便利です。<br />
                    <InlineMath math="t = g(x)" /> とおく場合、両辺を微分した <InlineMath math="\displaystyle \frac{dt}{dx} = g'(x)" /> を変形して、
                </p>
                <BlockMath math="dt = g'(x) \, dx" />
                <p>
                    と考えて、積分記号の中の <InlineMath math="dx" /> と <InlineMath math="g'(x)" /> をまとめて <InlineMath math="dt" /> に置き換えると機械的に計算できます。
                    これは Theorem 3.4-1 を覚えやすく書き直したもので、<InlineMath math="dt" /> や <InlineMath math="dx" /> 自体に数としての意味を与えているわけではありません。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この書き方で、実際に不定積分を求めてみます。</p>

            <ContentBox type="example" title="Example 3.4-1 （不定積分の計算）">
                <p>
                    次の不定積分を求めよ。
                </p>
                <BlockMath math="\int 2x \cos(x^2 + 1) \, dx" />
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="t = x^2 + 1" /> とおく。<br />
                    両辺を <InlineMath math="x" /> で微分すると <InlineMath math="\displaystyle \frac{dt}{dx} = 2x" />。<br />
                    形式的に <InlineMath math="dt = 2x \, dx" /> と書けるので、与式は次のように置き換わる。
                </p>
                <BlockMath math="\begin{aligned} &\int \cos(\underbrace{x^2 + 1}_{t}) \underbrace{2x \, dx}_{dt} \\ &= \int \cos t \, dt = \sin t + C \\ &= \sin(x^2 + 1) + C \end{aligned}" />
                <p className="mt-2 text-sm">
                    （最後に <InlineMath math="t" /> を元の <InlineMath math="x" /> の式に戻すのを忘れないこと！）
                </p>
            </ContentBox>

            <p className="leading-relaxed">この例では、内側の関数 <InlineMath math="x^2 + 1" /> の導関数 <InlineMath math="2x" /> が、被積分関数にちょうど掛かっていました。定数倍の違いであれば、外に出して調整できます。一方、<InlineMath math="x" /> を含む因子が足りない場合は、定数のように補うことはできません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 定積分の置換積分
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">定積分の置換積分</h2>

            <p>
                定積分で置換を行う場合は、<strong>積分区間（端点）も置き換える</strong>必要があります。<br />
                区間さえ変えれば、不定積分のように最後に <InlineMath math="x" /> の式に戻す必要はありません。
            </p>

            <p className="leading-relaxed">定積分では、置き換えた変数の範囲で積分し直すことで、元の変数に戻す手間を省けます。<InlineMath math="x" /> が <InlineMath math="a" /> から <InlineMath math="b" /> まで動くとき、新しい変数 <InlineMath math="t" /> がどこからどこまで動くのかを、置換の式から読み取ります。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 （定積分の置換積分）">
                <p>
                    <InlineMath math="f(x)" /> を区間 <InlineMath math="I" /> で連続な関数とする。関数 <InlineMath math="x = g(t)" /> が <InlineMath math="[\alpha, \beta]" /> で微分可能で導関数 <InlineMath math="g'(t)" /> が連続であり、
                    <InlineMath math="g(t)" /> の値が <InlineMath math="I" /> に入り、<InlineMath math="g(\alpha) = a" />、<InlineMath math="g(\beta) = b" /> であるとき、次が成り立つ。
                </p>
                <BlockMath math="\int_a^b f(x) \, dx = \int_\alpha^\beta f(g(t)) g'(t) \, dt" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>
                    <InlineMath math="f" /> は連続なので、第1基本定理（Theorem 3.3-1）により原始関数 <InlineMath math="F" /> をもつ。Theorem 3.4-1 の証明と同様に、<InlineMath math="F(g(t))" /> は連続関数 <InlineMath math="f(g(t))g'(t)" /> の原始関数である。
                    第2基本定理（Theorem 3.3-2）を両辺に使うと（積分の向きの約束により、<InlineMath math="a \ge b" /> や <InlineMath math="\alpha \ge \beta" /> の場合でも <InlineMath math="\displaystyle \int_a^b = F(b) - F(a)" /> が成り立つ）
                </p>
                <BlockMath math="\begin{aligned} \int_\alpha^\beta f(g(t)) g'(t) \, dt &= F(g(\beta)) - F(g(\alpha)) \\ &= F(b) - F(a) \\ &= \int_a^b f(x) \, dx \end{aligned}" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明からわかるように、<InlineMath math="g" /> が単調である必要はなく、端点の対応 <InlineMath math="g(\alpha) = a" />、<InlineMath math="g(\beta) = b" /> だけが効いています。具体例で、端点の置き換え方を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-2 （定積分の計算）">
                <p>
                    次の定積分を計算せよ。
                </p>
                <BlockMath math="\int_0^2 x \sqrt{4 - x^2} \, dx" />
                <p className="mt-3"><strong>解．</strong></p>
                <p>
                    <InlineMath math="t = 4 - x^2" /> とおく。形式的に微分して <InlineMath math="dt = -2x \, dx" />、すなわち <InlineMath math="\displaystyle x \, dx = -\frac{1}{2} dt" />。
                </p>
                <p>
                    積分区間の対応を調べる：<br />
                    <InlineMath math="x" /> が <InlineMath math="0 \to 2" /> と変化するとき、<InlineMath math="t" /> は <InlineMath math="(4-0^2) \to (4-2^2)" /> なので <InlineMath math="4 \to 0" />。
                </p>
                <div className="overflow-x-auto w-full md:w-1/2 flex border-collapse border border-slate-300 dark:border-slate-600 my-2 mx-auto justify-center text-center">
                    <table className="min-w-full">
                        <tbody>
                            <tr className="border-b border-slate-300 dark:border-slate-600">
                                <td className="p-2 border-r border-slate-300 dark:border-slate-600 font-bold"><InlineMath math="x" /></td>
                                <td className="p-2"><InlineMath math="0 \longrightarrow 2" /></td>
                            </tr>
                            <tr>
                                <td className="p-2 border-r border-slate-300 dark:border-slate-600 font-bold"><InlineMath math="t" /></td>
                                <td className="p-2"><InlineMath math="4 \longrightarrow 0" /></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    これらを代入して計算する：
                </p>
                <BlockMath math="\begin{aligned} \int_0^2 \sqrt{4 - x^2} \cdot x \, dx &= \int_4^0 \sqrt{t} \left( -\frac{1}{2} \right) dt \\ &= \frac{1}{2} \int_0^4 t^{1/2} \, dt \\ &= \frac{1}{2} \left[ \frac{2}{3} t^{3/2} \right]_0^4 \\ &= \frac{1}{3} \cdot 4^{3/2} = \frac{8}{3} \end{aligned}" />
                <p>2行目では、上端と下端を入れ替えて符号を戻した（§3.2 の約束）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 三角置換
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">三角関数の利用（三角置換）</h2>

            <p>
                被積分関数に <InlineMath math="\sqrt{a^2 - x^2}" /> などが含まれる場合、変数 <InlineMath math="x" /> を三角関数で置換することで平方根を外せるケースがあります。
            </p>

            <p className="leading-relaxed">置換には、被積分関数の一部を新しい文字と置く向きと、元の変数を別の関数で表す向きの2つがあります。次に扱う三角置換は後者の例で、恒等式 <InlineMath math="\sin^2 \theta + \cos^2 \theta = 1" /> などを使って、根号を外すことが目的です。</p>

            <ContentBox type="remark" title="三角置換のパターンと使い分け">
                <p>
                    以下の3つのパターンが頻出します（<InlineMath math="a > 0" />）：
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-4">
                    <li>
                        <strong><InlineMath math="\sqrt{a^2 - x^2}" /> を含む形：</strong><br />
                        <InlineMath math="x = a \sin \theta \quad (-\pi/2 \le \theta \le \pi/2)" /> とおく。<br />
                        公式 <InlineMath math="\sin^2 \theta + \cos^2 \theta = 1" /> より、<InlineMath math="\sqrt{a^2 - a^2 \sin^2 \theta} = a \cos \theta" /> とルートが外れます。円の面積を求める際などに使われます。
                    </li>
                    <li>
                        <strong><InlineMath math="\sqrt{a^2 + x^2}" /> または <InlineMath math="x^2 + a^2" /> の分母の形：</strong><br />
                        <InlineMath math="x = a \tan \theta \quad (-\pi/2 < \theta < \pi/2)" /> とおく。<br />
                        公式 <InlineMath math="1 + \tan^2 \theta = 1/\cos^2 \theta" /> を利用します。
                    </li>
                    <li>
                        <strong><InlineMath math="\sqrt{x^2 - a^2}" /> を含む形：</strong><br />
                        <InlineMath math="x = \dfrac{a}{\cos \theta}" /> などとおきます。<InlineMath math="1/\cos^2\theta - 1 = \tan^2\theta" /> を利用します。
                    </li>
                </ul>
            </ContentBox>

            <p className="leading-relaxed">1つ目のパターンを使って、円の面積に関係する定積分を計算してみます。</p>

            <ContentBox type="example" title="Example 3.4-3 （三角置換による計算）">
                <p>
                    <InlineMath math="\displaystyle \int_0^1 \sqrt{1 - x^2} \, dx" /> を求める。<InlineMath math="x = \sin \theta" />（<InlineMath math="0 \leq \theta \leq \pi/2" />）とおくと、<InlineMath math="dx = \cos \theta \, d\theta" />、<InlineMath math="\theta" /> は <InlineMath math="0" /> から <InlineMath math="\pi/2" /> まで動く。
                    この範囲で <InlineMath math="\cos \theta \geq 0" /> なので <InlineMath math="\sqrt{1 - \sin^2 \theta} = \cos \theta" /> であり、
                </p>
                <BlockMath math="\begin{aligned} \int_0^1 \sqrt{1 - x^2} \, dx &= \int_0^{\pi/2} \cos^2 \theta \, d\theta \\ &= \int_0^{\pi/2} \frac{1 + \cos 2\theta}{2} \, d\theta \\ &= \left[ \frac{\theta}{2} + \frac{\sin 2\theta}{4} \right]_0^{\pi/2} = \frac{\pi}{4} \end{aligned}" />
                <p>
                    となる。これは半径 <InlineMath math="1" /> の円の面積 <InlineMath math="\pi" /> の4分の1に一致する。
                </p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容を整理しておきます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* まとめ */}
            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>合成関数の微分を逆から見た手法が<strong>置換積分</strong>である（Theorem 3.4-1）。</li>
                    <li>微分記法 <InlineMath math="dx" /> などを分数の様に取り扱い、形式的な置き換えを行うと計算ミスが減る。</li>
                    <li><strong>定積分の置換</strong>では、変数を戻す必要はないが、<strong>積分区間の変更</strong>を絶対に行うこと（Proposition 3.4-1）。</li>
                    <li>平方根を含む式では、<InlineMath math="\sin \theta" /> や <InlineMath math="\tan \theta" /> と置く<strong>三角置換</strong>が有効な場合がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
