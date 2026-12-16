import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function DirichletAndNeumannProblems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                楕円型方程式では、時間変数がないので初期条件はなく、領域の境界全体で条件を課します。境界で値を指定するのがディリクレ問題、法線方向の微分（流束）を指定するのがノイマン問題です。この節では、2 つの問題の設定と、解の一意性に関する両者の違いを調べます。以下 <InlineMath math="\Omega" /> は滑らかな境界を持つ有界な開集合です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定常状態の問題では、過去の状態は関係せず、境界で何を指定するかだけで解が決まります。指定するのが温度そのものか熱の流れかによって、問題の性質は大きく変わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレ問題の設定</h2>

            <p className="leading-relaxed">温度を指定する条件は、実験で最も実現しやすいものの1つです。境界を氷水や熱源に接触させる状況を思い浮かべてください。解の一意性は、前節の最大値原理から保証されます。</p>

            <p className="leading-relaxed">
                境界の温度を指定したときの定常温度を求める問題が、ディリクレ問題です。
            </p>

            <ContentBox type="definition" title="Definition 8.3-1 (ディリクレ問題)">
                <p><InlineMath math="\Omega" /> 上の関数 <InlineMath math="f" /> と境界 <InlineMath math="\partial\Omega" /> 上の連続関数 <InlineMath math="g" /> に対し、</p>
                <BlockMath math="\Delta u = f \ \ (\Omega), \qquad u = g \ \ (\partial\Omega)" />
                <p>を満たす <InlineMath math="u" /> を求める問題を<b>ディリクレ問題</b>という。<InlineMath math="u \in C^2(\Omega) \cap C(\bar{\Omega})" /> である解を<b>古典解</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-1 (簡単なディリクレ問題)">
                <p>(1) 1 次元 <InlineMath math="\Omega = (0, 1)" /> で <InlineMath math="u'' = 0" />、<InlineMath math="u(0) = a" />、<InlineMath math="u(1) = b" /> の解は、1 次関数 <InlineMath math="u = a + (b - a)x" /> である。</p>
                <p>(2) 単位円板で境界値 <InlineMath math="g = \cos\theta" /> を与えると、<InlineMath math="u = x" /> は調和で、境界 <InlineMath math="x = \cos\theta" /> で <InlineMath math="g" /> に等しい。Theorem 8.2-3 から、これが唯一の解である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-2 (円板での分離変数)">
                <p>極座標でのラプラシアン <InlineMath math="u_{rr} + u_r/r + u_{\theta\theta}/r^2" /> に <InlineMath math="u = R(r)\Theta(\theta)" /> を代入すると、<InlineMath math="\Theta" /> は周期 <InlineMath math="2\pi" /> の <InlineMath math="\cos n\theta" />、<InlineMath math="\sin n\theta" />、<InlineMath math="R" /> は原点で有界な <InlineMath math="r^n" /> となる。よって単位円板での解は</p>
                <BlockMath math="u = \frac{a_0}{2} + \sum_{n=1}^\infty r^n(a_n\cos n\theta + b_n\sin n\theta)" />
                <p>の形で、<InlineMath math="a_n, b_n" /> は <InlineMath math="g" /> のフーリエ係数である。<InlineMath math="g = \cos^2\theta = \frac{1}{2} + \frac{1}{2}\cos 2\theta" /> なら</p>
                <BlockMath math="u = \frac{1}{2} + \frac{r^2\cos 2\theta}{2} = \frac{1}{2} + \frac{x^2 - y^2}{2}" />
                <p>である。原点での値 <InlineMath math="1/2" /> は、境界値 <InlineMath math="\cos^2\theta" /> の平均に等しい（Theorem 8.2-1）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ディリクレ問題では、境界の値を自由に与えることができました。同じ方程式でも、境界での流れを指定する場合には、事情が異なります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ノイマン問題の設定と必要条件</h2>

            <p className="leading-relaxed">
                境界から流れ出る熱流束を指定するのがノイマン問題です。
            </p>

            <ContentBox type="definition" title="Definition 8.3-2 (ノイマン問題)">
                <p><InlineMath math="\nu" /> を <InlineMath math="\partial\Omega" /> の外向き単位法線とする。</p>
                <BlockMath math="\Delta u = f \ \ (\Omega), \qquad \frac{\partial u}{\partial\nu} = g \ \ (\partial\Omega)" />
                <p>を満たす <InlineMath math="u" /> を求める問題を<b>ノイマン問題</b>という。<InlineMath math="\partial u/\partial\nu = \nabla u\cdot\nu" /> は法線微分である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.3-3 (円板のノイマン問題)">
                <p>単位円板で <InlineMath math="\Delta u = 0" />、<InlineMath math="\partial u/\partial r = \cos\theta" /> とする。<InlineMath math="u = x = r\cos\theta" /> は <InlineMath math="\partial u/\partial r = \cos\theta" /> を満たすので解である。しかし定数 <InlineMath math="C" /> を加えた <InlineMath math="x + C" /> も解であり、解は一意に決まらない。法線微分しか指定しないので、定数の不定性が残る。</p>
            </ContentBox>

            <p className="leading-relaxed">定常状態であるためには、内部で発生する熱と境界から出ていく熱の量がつり合っていなければなりません。つり合いが破れていれば、温度は変化し続けるはずです。この直感を数式で確かめます。</p>

            <p className="leading-relaxed">
                ノイマン問題では、データが勝手に選べないこともわかります。
            </p>

            <ContentBox type="theorem" title="Theorem 8.3-1 (ノイマン問題の適合条件と一意性)">
                <p><InlineMath math="u \in C^2(\bar{\Omega})" /> をノイマン問題の解とする。</p>
                <p>(1) 適合条件</p>
                <BlockMath math="\int_\Omega f\,dx = \int_{\partial\Omega}g\,dS" />
                <p>が成り立つ。</p>
                <p>(2) <InlineMath math="\Omega" /> が連結なら、<InlineMath math="C^2(\bar{\Omega})" /> の解は定数の差を除いて一意である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 発散定理から</p>
                <BlockMath math="\int_\Omega f\,dx = \int_\Omega\mathrm{div}\,\nabla u\,dx = \int_{\partial\Omega}\frac{\partial u}{\partial\nu}\,dS = \int_{\partial\Omega}g\,dS" />
                <p>である。</p>
                <p>(2) 2 つの解の差 <InlineMath math="w" /> は <InlineMath math="\Delta w = 0" />、<InlineMath math="\partial w/\partial\nu = 0" /> を満たす。発散定理を <InlineMath math="w\nabla w" /> に使うと、<InlineMath math="\mathrm{div}(w\nabla w) = |\nabla w|^2 + w\Delta w" /> から</p>
                <BlockMath math="\int_\Omega|\nabla w|^2\,dx = \int_{\partial\Omega}w\frac{\partial w}{\partial\nu}\,dS - \int_\Omega w\Delta w\,dx = 0" />
                <p>である。<InlineMath math="|\nabla w|^2" /> は連続で 0 以上なので <InlineMath math="\nabla w = 0" /> であり、連結な <InlineMath math="\Omega" /> で <InlineMath math="w" /> は定数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">定理の条件は、解を求める前に確かめるべきものです。</p>

            <p className="leading-relaxed">
                適合条件が破れると解が存在しないことを、1 次元の例で見ます。
            </p>

            <ContentBox type="example" title="Example 8.3-4 (適合条件の確認)">
                <p><InlineMath math="\Omega = (0, 1)" /> で <InlineMath math="u'' = 1" />、<InlineMath math="u'(0) = 0" /> とする。外向き法線微分は <InlineMath math="x = 1" /> で <InlineMath math="u'(1)" />、<InlineMath math="x = 0" /> で <InlineMath math="-u'(0)" /> なので、適合条件は <InlineMath math="\displaystyle \int_0^11\,dx = u'(1) - u'(0)" />、すなわち <InlineMath math="u'(1) = 1" /> である。</p>
                <p>(1) <InlineMath math="u'(1) = 1" /> なら、<InlineMath math="u = x^2/2 + C" /> が解である。</p>
                <p>(2) <InlineMath math="u'(1) = 2" /> とすると、<InlineMath math="u'' = 1" />、<InlineMath math="u'(0) = 0" /> から <InlineMath math="u' = x" /> で <InlineMath math="u'(1) = 1 \ne 2" /> となり、解は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">2つの問題の違いは、定数を足す自由度と適合条件に現れます。次節では、ディリクレ問題の解を具体的に表すための基本の関数を作ります。</p>

            <p className="leading-relaxed">
                適合条件には、はっきりした物理的意味があります。
            </p>

            <ContentBox type="remark" title="ノイマン問題の物理的意味">
                <p>定常な熱伝導で、<InlineMath math="-f" /> を単位体積あたりの熱源の強さ、<InlineMath math="-g" /> を境界から流れ込む熱流束と考えます。適合条件は、領域内で発生する熱の総量と境界を通って出入りする熱の総量が釣り合うことを表します。釣り合わなければ温度は上がり続けるか下がり続け、定常状態は存在しません。また、温度の基準点を変えても熱の流れは変わらないので、定数の不定性が残ります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節では「ディリクレ問題とノイマン問題」を学びました。大切な点を次に整理します。続く §8.4 では「ポアソン方程式と基本解」に進みます。
            </p>

            <ContentBox type="note" title="§8.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ディリクレ問題は境界で値を、ノイマン問題は境界で法線微分を指定する。</li>
                    <li>円板のディリクレ問題は、分離変数で <InlineMath math="r^n\cos n\theta" />、<InlineMath math="r^n\sin n\theta" /> の級数として解ける。</li>
                    <li>ノイマン問題が解を持つには、適合条件 <InlineMath math="\displaystyle \int_\Omega f = \int_{\partial\Omega}g" /> が必要である。</li>
                    <li>ノイマン問題の解は、連結な領域では定数の差を除いて一意である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
