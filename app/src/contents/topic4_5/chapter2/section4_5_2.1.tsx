import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_1_1, Fig2_1_2 } from '../figures/Figures';

export default function ProjectionOntoConvexSets() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">点から集合への「いちばん近い点」は、いつ存在して、いつ1つに定まるでしょうか。閉凸集合ではつねにただ1つ存在します。この射影は、分離定理から最適化アルゴリズムまで、繰り返し使う道具になります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">一般の閉集合では、最も近い点が複数あることがあります。円周と中心がその例です。凸性を仮定すると、2つの最近点の中点がさらに近くなるため、このような事態が起こらなくなります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最近傍点の存在と一意性</h2>
            <p className="leading-relaxed">線形代数学では、部分空間への直交射影が基本的な道具です。これを閉凸集合に広げます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-1 (射影定理)">
                <p><InlineMath math="C \subset \mathbb{R}^n" /> を空でない閉凸集合、<InlineMath math="x \in \mathbb{R}^n" /> とする。<InlineMath math="\displaystyle \|x - p\| = \inf_{y\in C}\|x - y\|" /> を満たす <InlineMath math="p \in C" /> がただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y_0 \in C" /> をとる。<InlineMath math="\|x - y\| \le \|x - y_0\|" /> を満たす <InlineMath math="y \in C" /> の全体は、空でない有界閉集合である。連続関数 <InlineMath math="y \mapsto \|x - y\|" /> はそこで最小値をとり、それが <InlineMath math="C" /> 全体での最小値になる。一意性を示す。<InlineMath math="p, q" /> がともに最小値 <InlineMath math="d" /> を与えるとする。平行四辺形の等式より</p>
                <BlockMath math="\Bigl\|x - \frac{p+q}{2}\Bigr\|^2 = d^2 - \frac{\|p - q\|^2}{4}" />
                <p>である。<InlineMath math="(p+q)/2 \in C" /> なので左辺は <InlineMath math="d^2" /> 以上であり、<InlineMath math="p = q" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">存在と一意性がわかったので、この点に名前をつけます。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (射影)">
                <p>Theorem 2.1-1 の点 <InlineMath math="p" /> を <InlineMath math="x" /> の <InlineMath math="C" /> への<b>射影（projection）</b>といい、<InlineMath math="P_C(x)" /> と書く。距離 <InlineMath math="d_C(x) = \|x - P_C(x)\|" /> を<b>距離関数（distance function）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (球と箱への射影)">
                <p>閉球 <InlineMath math="\{y \mid \|y\| \le r\}" /> では、<InlineMath math="\|x\| \le r" /> のとき <InlineMath math="P_C(x) = x" />、それ以外では <InlineMath math="P_C(x) = rx/\|x\|" /> である。箱 <InlineMath math="[0,1]^n" /> では、各成分を <InlineMath math="[0,1]" /> に切り詰めた点 <InlineMath math="\min(\max(x_i, 0), 1)" /> になる。後者は、<InlineMath math="\displaystyle \|x - y\|^2 = \sum(x_i - y_i)^2" /> を成分ごとに最小化すればわかる。</p>
            </ContentBox>

            <Figure label="Figure 2.1-1" caption={<>閉球と箱への射影。</>}>
                <Fig2_1_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">存在には閉であることが、一意性には凸であることが効いています。どちらの仮定も省けません。開いた円板の外の点には最も近い点がなく、2点からなる集合では一意性が崩れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">変分不等式による特徴づけ</h2>
            <p className="leading-relaxed">射影かどうかは、角度の条件で判定できます。<InlineMath math="x - p" /> と、<InlineMath math="p" /> から <InlineMath math="C" /> の点へ向かうベクトルが、鈍角か直角をなすという条件です。</p>

            <ContentBox type="theorem" title="Theorem 2.1-2 (射影の特徴づけ)">
                <p><InlineMath math="p \in C" /> が <InlineMath math="P_C(x)" /> であることは、次の不等式がすべての <InlineMath math="y \in C" /> で成り立つことと同値である。</p>
                <BlockMath math="\langle x - p, y - p\rangle \le 0" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = P_C(x)" /> とする。<InlineMath math="0 < t \le 1" /> に対し <InlineMath math="p + t(y - p) \in C" /> なので</p>
                <BlockMath math="\begin{aligned} \|x - p\|^2 &\le \|x - p - t(y - p)\|^2 \\ &= \|x - p\|^2 - 2t\langle x - p, y - p\rangle \\ &\quad + t^2\|y - p\|^2 \end{aligned}" />
                <p>である。整理して <InlineMath math="t" /> で割り、<InlineMath math="t \to 0" /> とすれば不等式を得る。逆に不等式が成り立てば</p>
                <BlockMath math="\|x - y\|^2 \ge \|x - p\|^2 + \|y - p\|^2" />
                <p>となるので、<InlineMath math="p" /> は最近傍点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この判定法を使うと、射影の公式を確かめられます。</p>

            <ContentBox type="example" title="Example 2.1-2 (半空間への射影)">
                <p><InlineMath math="H = \{y \mid \langle a, y\rangle \le \beta\}" /> とする。<InlineMath math="\langle a, x\rangle > \beta" /> ならば</p>
                <BlockMath math="P_H(x) = x - \frac{\langle a, x\rangle - \beta}{\|a\|^2}\,a" />
                <p>である。右辺を <InlineMath math="p" /> とすると <InlineMath math="\langle a, p\rangle = \beta" /> で、<InlineMath math="y \in H" /> に対し <InlineMath math="x - p" /> は <InlineMath math="a" /> の正の定数倍なので <InlineMath math="\langle x - p, y - p\rangle \le 0" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 2.1-2" caption={<>半空間への射影。</>}>
                <Fig2_1_2 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">角度の条件は、最小化の必要十分条件を不等式で表したものです。後で学ぶ最適性条件の、最も基本的な例になっています。微分が <InlineMath math="0" /> という条件は、制約があるとこの不等式に置き換わります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">射影の非拡大性</h2>
            <p className="leading-relaxed">2点を射影しても、距離は広がりません。さらに強い不等式が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 2.1-3 (射影の非拡大性)">
                <p>任意の <InlineMath math="x, y" /> に対して、次の不等式が成り立つ。</p>
                <BlockMath math="\begin{aligned} &\|P_C x - P_C y\|^2 \\ &\quad \le \langle x - y, P_C x - P_C y\rangle \end{aligned}" />
                <p>とくに <InlineMath math="\|P_C x - P_C y\| \le \|x - y\|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = P_C x" />、<InlineMath math="q = P_C y" /> とする。Theorem 2.1-2 より <InlineMath math="\langle x - p, q - p\rangle \le 0" /> と <InlineMath math="\langle y - q, p - q\rangle \le 0" /> が成り立つ。2式を足すと <InlineMath math="\langle (x - y) - (p - q), q - p\rangle \le 0" />、すなわち第1の不等式を得る。右辺にコーシー＝シュワルツの不等式を使えば後半が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">第1の不等式をもつ写像を<b>堅非拡大（firmly nonexpansive）</b>といいます。Chapter 8 のアルゴリズムの収束は、この性質に支えられています。</p>

            <ContentBox type="remark" title="射影が使えるアルゴリズム">
                <p>射影が簡単に計算できる集合は、最適化で重宝されます。制約つき問題では、勾配の方向に進んでから制約集合へ射影する、という反復が基本になります。2つの凸集合の共通点を探すには、それぞれへの射影を交互に繰り返す方法があります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空でない閉凸集合への最近傍点はただ1つ存在する（Theorem 2.1-1）。</li>
                    <li><InlineMath math="p = P_C x" /> は変分不等式 <InlineMath math="\langle x - p, y - p\rangle \le 0" /> で特徴づけられる（Theorem 2.1-2）。</li>
                    <li>射影は堅非拡大で、とくに非拡大である（Theorem 2.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
