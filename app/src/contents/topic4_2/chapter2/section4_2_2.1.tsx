import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MonodromyTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">解析接続の結果は、曲線を固定すれば一意でした。では、曲線を少し動かしたら結果は変わるでしょうか。本節で示すモノドロミー定理は、端点を固定して連続的に変形する限り、結果が変わらないことを保証します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">端点が同じ2本の曲線が、特異点の同じ側を通るのか、反対側を通るのかで、結果は違う可能性があります。変形の途中で障害にぶつからなければ結果は変わらない、というのが直感です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モノドロミー定理</h2>
            <p className="leading-relaxed">曲線 <InlineMath math="\gamma_0, \gamma_1" /> が領域 <InlineMath math="D" /> 内で<b>端点を固定してホモトピック</b>であるとは、<InlineMath math="\gamma_0" /> から <InlineMath math="\gamma_1" /> へ、端点を動かさずに <InlineMath math="D" /> 内で連続的に変形できることでした。証明の鍵は、近い曲線に沿う接続は同じ結果になる、という点です。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (モノドロミー定理)">
                <p><InlineMath math="D" /> を領域、<InlineMath math="a \in D" /> とし、<InlineMath math="a" /> の近傍の関数要素 <InlineMath math="f" /> は <InlineMath math="a" /> を始点とする <InlineMath math="D" /> 内のどの曲線に沿っても解析接続できるとする。<InlineMath math="a" /> から <InlineMath math="b" /> への曲線 <InlineMath math="\gamma_0, \gamma_1" /> が <InlineMath math="D" /> 内で端点を固定してホモトピックならば、それぞれに沿う接続は <InlineMath math="b" /> の近傍で一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H : [0,1]^2 \to D" /> をホモトピーとし、<InlineMath math="\gamma_s(t) = H(s,t)" /> とする。<InlineMath math="s" /> を固定し、<InlineMath math="\gamma_s" /> に沿う接続を <InlineMath math="(f_t)" /> とする。Corollary 1.3-1 より <InlineMath math="\varepsilon > 0" /> があり、各 <InlineMath math="f_t" /> は中心 <InlineMath math="\gamma_s(t)" />、半径 <InlineMath math="\varepsilon" /> の円板 <InlineMath math="D_t" /> で正則である。<InlineMath math="H" /> の一様連続性より、<InlineMath math="s'" /> が <InlineMath math="s" /> に近ければ、すべての <InlineMath math="t" /> で</p>
                <BlockMath math="|\gamma_{s'}(t) - \gamma_s(t)| < \frac{\varepsilon}{2}" />
                <p>となる。<InlineMath math="E_t" /> を中心 <InlineMath math="\gamma_{s'}(t)" />、半径 <InlineMath math="\varepsilon/2" /> の円板とすると <InlineMath math="E_t \subset D_t" /> である。<InlineMath math="g_t = f_t|_{E_t}" /> は、<InlineMath math="t'" /> が <InlineMath math="t" /> に近ければ <InlineMath math="g_{t'}" /> と重なりで一致するので、<InlineMath math="\gamma_{s'}" /> に沿う接続である。端点では <InlineMath math="\gamma_{s'}(0) = a" />、<InlineMath math="\gamma_{s'}(1) = b" /> だから、<InlineMath math="g_0 = f" />、<InlineMath math="g_1 = f_1" /> が近傍で成り立つ。</p>
                <p>よって Theorem 1.3-1 より、<InlineMath math="\gamma_{s'}" /> に沿う接続の終点の値は <InlineMath math="\gamma_s" /> の場合と同じである。終点の関数は <InlineMath math="s" /> について局所定数で、<InlineMath math="[0,1]" /> は連結だから定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">2つの仮定に注意してください。曲線の変形は <InlineMath math="D" /> の内部で行うこと、そして変形の途中のすべての曲線に沿って接続できることです。</p>

            <ContentBox type="example" title="Example 2.1-1 (対数の上半分と下半分)">
                <p><InlineMath math="D = \mathbb{C} \setminus \{0\}" /> で、<InlineMath math="1" /> から <InlineMath math="-1" /> への上半円と下半円は <InlineMath math="D" /> 内でホモトピックでない。実際、<InlineMath math="\mathrm{Log}" /> をそれぞれに沿って接続すると、<InlineMath math="-1" /> での値は <InlineMath math="\pi i" /> と <InlineMath math="-\pi i" /> で異なる。同じ上半平面内を通る2つの道なら、結果は一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の適用では、接続できない点を避けて変形できるかを確かめます。領域に穴がなければ、この確認は自動的に満たされます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">単連結領域での一価性</h2>
            <p className="leading-relaxed">単連結領域では、端点が同じ曲線はすべてホモトピックです。ここから最も使いやすい形が得られます。</p>

            <ContentBox type="corollary" title="Corollary 2.1-1 (単連結領域での一価な接続)">
                <p><InlineMath math="D" /> を単連結領域とし、<InlineMath math="a \in D" /> の近傍の関数要素 <InlineMath math="f" /> が <InlineMath math="D" /> 内のどの曲線に沿っても接続できるとする。このとき <InlineMath math="F \in \mathcal{O}(D)" /> で、<InlineMath math="a" /> の近傍で</p>
                <BlockMath math="F = f" />
                <p>となるものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="z \in D" /> に対し <InlineMath math="a" /> から <InlineMath math="z" /> への曲線に沿って接続し、終点の値を <InlineMath math="F(z)" /> と定める。単連結性と Theorem 2.1-1 より曲線の取り方によらない。<InlineMath math="z" /> の近くの点 <InlineMath math="w" /> へは、曲線に線分を継ぎ足して到達できるので、<InlineMath math="F(w)" /> は終点の正則な要素の値に等しい。よって <InlineMath math="F" /> は正則である。一意性は Theorem 1.1-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">応用として、零点のない正則関数の対数がとれます。</p>

            <ContentBox type="corollary" title="Corollary 2.1-2 (対数と累乗根の存在)">
                <p><InlineMath math="D" /> を単連結領域、<InlineMath math="g \in \mathcal{O}(D)" /> は零点をもたないとする。このとき <InlineMath math="h \in \mathcal{O}(D)" /> で <InlineMath math="e^h = g" /> となるものがある。また任意の <InlineMath math="n \ge 1" /> で <InlineMath math="k^n = g" /> となる <InlineMath math="k \in \mathcal{O}(D)" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="a \in D" /> の近くで <InlineMath math="\log g" /> の分枝をとる。曲線に沿った各点でも、<InlineMath math="g" /> が <InlineMath math="0" /> でないので局所的に分枝があり、定数 <InlineMath math="2\pi im" /> を調整してつなげられる。よって接続は常に可能で、Corollary 2.1-1 より <InlineMath math="h" /> を得る。<InlineMath math="e^h = g" /> は Theorem 1.1-1 より <InlineMath math="D" /> 全体で成り立つ。<InlineMath math="k = e^{h/n}" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">接続がどこかで行き詰まる場合は、単連結でも結論は出ません。</p>

            <ContentBox type="example" title="Example 2.1-2 (仮定が欠ける場合)">
                <p><InlineMath math="\mathbb{C}" /> は単連結だが、<InlineMath math="\sqrt{z}" /> の要素は原点を通る曲線に沿って接続できない。そのため <InlineMath math="\mathbb{C}" /> 上の一価な平方根は存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">穴のある領域では、道筋による違いが本当に現れます。その違いを捨てるのではなく、整理して記録することを考えます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">モノドロミー作用</h2>
            <p className="leading-relaxed">単連結でない場合は、閉曲線を一周するたびに分枝が入れ替わります。この入れ替わりは群の作用として記述できます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (モノドロミー)">
                <p><InlineMath math="f" /> が <InlineMath math="D" /> のどの曲線に沿っても接続できるとする。<InlineMath math="a" /> を基点とする閉曲線 <InlineMath math="\sigma" /> に対し、<InlineMath math="a" /> での分枝 <InlineMath math="g" /> を <InlineMath math="\sigma" /> に沿って接続した結果を <InlineMath math="g \cdot \sigma" /> と書く。この対応を<b>モノドロミー（monodromy）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-3 (立方根のモノドロミー)">
                <p><InlineMath math="D = \mathbb{C} \setminus \{0\}" />、<InlineMath math="a = 1" /> とする。<InlineMath math="z^{1/3}" /> の <InlineMath math="a" /> での分枝は <InlineMath math="g_0, \omega g_0, \omega^2 g_0" />（<InlineMath math="\omega = e^{2\pi i/3}" />）の3個である。正の向きの単位円は <InlineMath math="\omega^k g_0" /> を <InlineMath math="\omega^{k+1} g_0" /> に移し、3個を巡回的に入れ替える。</p>
            </ContentBox>
            <p className="leading-relaxed">この対応は、基本群の言葉に翻訳できます。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (基本群の作用)">
                <p><InlineMath math="g \cdot \sigma" /> は <InlineMath math="\sigma" /> のホモトピー類だけで決まる。また道の積 <InlineMath math="\sigma\tau" />（<InlineMath math="\sigma" /> の次に <InlineMath math="\tau" />）に対して</p>
                <BlockMath math="g \cdot (\sigma\tau) = (g \cdot \sigma) \cdot \tau" />
                <p>が成り立ち、基本群 <InlineMath math="\pi_1(D, a)" /> は分枝の集合に右から作用する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は Theorem 2.1-1 である。後半は、<InlineMath math="\sigma\tau" /> に沿う接続が、まず <InlineMath math="\sigma" /> に沿って接続し、その結果を <InlineMath math="\tau" /> に沿って接続したものに一致することから従う（Theorem 1.3-1）。定数曲線は恒等的に作用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="微分方程式とモノドロミー">
                <p>特異点をもつ線形微分方程式の解は、特異点を一周すると別の解の1次結合になります。こうして基本群の行列表現が得られ、モノドロミー表現と呼ばれます。超幾何微分方程式の研究や、与えられた表現をもつ方程式を求めるリーマン＝ヒルベルト問題は、ここから発展しました。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>端点を固定してホモトピックな曲線に沿う接続の結果は一致する（Theorem 2.1-1）。</li>
                    <li>単連結領域で接続が常に可能なら、一価な正則関数が定まる（Corollary 2.1-1）。</li>
                    <li>単連結領域の零点のない関数は対数と累乗根をもつ（Corollary 2.1-2）。</li>
                    <li>閉曲線に沿う接続は基本群の作用を定める（Proposition 2.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
