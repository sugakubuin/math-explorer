import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniquenessOfContinuation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の対数の例では、一周すると別の関数になりました。それでは、道筋を固定すれば結果はただ1つに決まるのでしょうか。本節ではこれを肯定的に示し、さらに接続の途中で保たれる量を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">接続という操作が数学的に意味をもつためには、結果が、途中で選んだ円板の取り方などに左右されてはいけません。まず、この点を一致の定理から確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線に沿った接続の一意性</h2>

            <ContentBox type="theorem" title="Theorem 1.3-1 (解析接続の一意性)">
                <p><InlineMath math="(f_t, D_t)" /> と <InlineMath math="(g_t, E_t)" /> を同じ曲線 <InlineMath math="\gamma" /> に沿った解析接続とする。<InlineMath math="\gamma(0)" /> の近傍で <InlineMath math="f_0 = g_0" /> ならば、<InlineMath math="\gamma(1)" /> の近傍で次が成り立つ。</p>
                <BlockMath math="f_1 = g_1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="D_t" /> と <InlineMath math="E_t" /> は同心円板なので、<InlineMath math="D_t \cap E_t" /> は小さい方の円板である。<InlineMath math="T" /> を、<InlineMath math="D_t \cap E_t" /> 上で <InlineMath math="f_t = g_t" /> となる <InlineMath math="t" /> の全体とする。仮定と Theorem 1.1-1 より <InlineMath math="0 \in T" /> である。</p>
                <p><InlineMath math="T" /> が開集合であること。<InlineMath math="t \in T" /> とする。<InlineMath math="s" /> が <InlineMath math="t" /> に近ければ <InlineMath math="\gamma(s) \in D_t \cap E_t" /> で、<InlineMath math="f_s = f_t" />、<InlineMath math="g_s = g_t" /> が重なりで成り立つ。よって <InlineMath math="\gamma(s)" /> の近傍で <InlineMath math="f_s = f_t = g_t = g_s" /> となり、<InlineMath math="s \in T" /> である。</p>
                <p><InlineMath math="T" /> が閉集合であること。<InlineMath math="t_n \in T" />、<InlineMath math="t_n \to t" /> とする。大きな <InlineMath math="n" /> では <InlineMath math="\gamma(t_n) \in D_t \cap E_t" /> で、<InlineMath math="\gamma(t_n)" /> の近傍において <InlineMath math="f_t = f_{t_n} = g_{t_n} = g_t" /> である。Theorem 1.1-1 より <InlineMath math="t \in T" /> となる。</p>
                <p><InlineMath math="[0,1]" /> は連結なので <InlineMath math="T = [0,1]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明は、2つの接続が一致する時刻の全体が、区間の中で開かつ閉であることを示すものです。区間は連結なので、それは区間全体になります。</p>

            <p className="leading-relaxed">したがって「<InlineMath math="f_0" /> を <InlineMath math="\gamma" /> に沿って接続した結果」という言い方が意味をもちます。円板の大きさの取り方には依存しません。</p>

            <ContentBox type="example" title="Example 1.3-1 (平方根の一周)">
                <p><InlineMath math="\gamma(t) = e^{2\pi it}" /> に沿って、<InlineMath math="f_0(1) = 1" /> となる <InlineMath math="\sqrt{z}" /> を接続する。<InlineMath math="\gamma(t)" /> の近くの分枝で <InlineMath math="f_t(\gamma(t)) = e^{\pi it}" /> となるものが接続を与え、Theorem 1.3-1 よりこれ以外にない。終点では <InlineMath math="f_1(1) = -1" />、すなわち <InlineMath math="f_1 = -f_0" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">接続は、四則演算や微分と両立します。</p>

            <ContentBox type="proposition" title="Proposition 1.3-1 (微分と関数関係の保存)">
                <p><InlineMath math="(f_t, D_t)" /> を <InlineMath math="\gamma" /> に沿った解析接続とする。</p>
                <p>(1) <InlineMath math="(f_t', D_t)" /> は <InlineMath math="\gamma" /> に沿った解析接続である。</p>
                <p>(2) <InlineMath math="P" /> を多項式とする。<InlineMath math="\gamma(0)" /> の近傍で</p>
                <BlockMath math="P(z, f_0(z), f_0'(z)) = 0" />
                <p>ならば、すべての <InlineMath math="t" /> で <InlineMath math="f_t" /> も同じ関係を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f_s = f_t" /> が重なりで成り立てば、<InlineMath math="f_s' = f_t'" /> も成り立つ。</p>
                <p>(2) <InlineMath math="g_t(z) = P(z, f_t(z), f_t'(z))" /> は (1) より <InlineMath math="\gamma" /> に沿った解析接続である。恒等的に <InlineMath math="0" /> の族も接続で、<InlineMath math="g_0 = 0" /> だから、Theorem 1.3-1 より <InlineMath math="g_t = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">(1) は、元の関数が多価でも導関数は一価になる場合があることを説明します。</p>

            <ContentBox type="example" title="Example 1.3-2 (対数の導関数と微分方程式)">
                <p><InlineMath math="\log z" /> を接続すると定数 <InlineMath math="2\pi in" /> だけ変わりうるが、導関数 <InlineMath math="1/z" /> は変わらない。また <InlineMath math="\sqrt{z}" /> の任意の分枝 <InlineMath math="w" /> は <InlineMath math="2zw' - w = 0" /> と <InlineMath math="w^2 = z" /> を満たし、これらの関係は接続の途中で保たれる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ここまでで、接続の結果が曲線だけで定まり、代数的な関係も保たれることがわかりました。次に問題になるのは、接続を続けるときに使える円板の大きさです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">収束半径の変化</h2>
            <p className="leading-relaxed">次に、接続の途中でのべき級数の収束半径を調べます。これは次章のモノドロミー定理の証明で使います。</p>

            <ContentBox type="theorem" title="Theorem 1.3-2 (収束半径の連続性)">
                <p><InlineMath math="\gamma" /> に沿った解析接続 <InlineMath math="(f_t, D_t)" /> に対し、<InlineMath math="f_t" /> を <InlineMath math="\gamma(t)" /> でべき級数展開したときの収束半径を <InlineMath math="R(t)" /> とする。このとき、すべての <InlineMath math="t" /> で <InlineMath math="R(t) = \infty" /> であるか、または <InlineMath math="R" /> は <InlineMath math="[0,1]" /> 上の有限値連続関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s" /> が <InlineMath math="t" /> に近く、<InlineMath math="|\gamma(s) - \gamma(t)|" /> が <InlineMath math="D_t" /> の半径より小さいとする。<InlineMath math="t" /> でのべき級数の和 <InlineMath math="F_t" /> は半径 <InlineMath math="R(t)" /> の円板で正則で、<InlineMath math="\gamma(s)" /> の近傍で <InlineMath math="f_s" /> に一致する。<InlineMath math="F_t" /> は中心 <InlineMath math="\gamma(s)" />、半径 <InlineMath math="R(t) - |\gamma(s) - \gamma(t)|" /> の円板で正則だから</p>
                <BlockMath math="R(s) \ge R(t) - |\gamma(s) - \gamma(t)|" />
                <p>である。<InlineMath math="s" /> と <InlineMath math="t" /> を入れ替えた不等式も成り立つ。よって <InlineMath math="R(t) = \infty" /> なら近くの <InlineMath math="R(s)" /> も <InlineMath math="\infty" /> で、有限なら <InlineMath math="|R(s) - R(t)| \le |\gamma(s) - \gamma(t)|" /> となる。<InlineMath math="\{R = \infty\}" /> は開かつ閉なので、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに <InlineMath math="R(t)" /> が有限のとき、コンパクト性から最小値は正です。接続に使う円板は、一定の大きさを保って選べることになります。</p>

            <ContentBox type="corollary" title="Corollary 1.3-1 (円板の大きさの下限)">
                <p><InlineMath math="\gamma" /> に沿った解析接続があれば、ある <InlineMath math="\varepsilon > 0" /> があって、すべての <InlineMath math="t" /> で <InlineMath math="f_t" /> は中心 <InlineMath math="\gamma(t)" />、半径 <InlineMath math="\varepsilon" /> の円板まで正則に延びる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="R \equiv \infty" /> ならば明らかである。そうでなければ <InlineMath math="R" /> は <InlineMath math="[0,1]" /> 上の正の連続関数なので、最小値 <InlineMath math="\varepsilon > 0" /> をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">収束半径が小さくなるのは、曲線が特異点に近づくときです。</p>

            <ContentBox type="example" title="Example 1.3-3 (収束半径と特異点)">
                <p><InlineMath math="\log z" /> を <InlineMath math="\gamma(t) = 1 - t/2" /> に沿って接続すると、<InlineMath math="\gamma(t)" /> での収束半径は原点までの距離 <InlineMath math="R(t) = 1 - t/2" /> である。曲線が原点に達すると <InlineMath math="R" /> は <InlineMath math="0" /> になり、接続は続けられない。</p>
            </ContentBox>
            <p className="leading-relaxed">端点が同じでも曲線が違えば結果が違いうる、という問題が残っています。次章のモノドロミー定理は、この点に答えを与えます。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="一意性の範囲">
                <p>Theorem 1.3-1 が保証するのは、同じ曲線に沿った接続の一意性だけです。端点が同じでも曲線が違えば、結果は違ってかまいません。どの程度曲線を変えてもよいかを答えるのが、次章のモノドロミー定理です。答えは、連続的に変形できる曲線どうしなら結果は同じ、というものです。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>同じ曲線に沿った解析接続の結果はただ1つである（Theorem 1.3-1）。</li>
                    <li>接続は微分や多項式の関数関係を保つ（Proposition 1.3-1）。</li>
                    <li>収束半径は接続の途中で連続に変化し、正の下限をもつ（Theorem 1.3-2、Corollary 1.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
