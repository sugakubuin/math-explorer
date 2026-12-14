import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function BasicRiemannSurfaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">抽象的な定義を、具体的な曲面で確かめます。対数と平方根のリーマン面をシートの貼り合わせとして組み立て、さらに代数方程式が定める曲線がリーマン面になることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">前節の定義は一般的ですが、実際のリーマン面がどのような姿をしているかは、定義からは見えません。多価関数ごとに対応する面を、手を動かして作ってみます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">対数のリーマン面</h2>
            <p className="leading-relaxed">方程式 <InlineMath math="z = e^w" /> を満たす組の全体を考えると、貼り合わせの図が式で表せます。</p>

            <ContentBox type="example" title="Example 3.2-1 (対数の曲面の貼り合わせ)">
                <p>切れ目を入れた平面 <InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> のコピー <InlineMath math="S_k" />（<InlineMath math="k" /> は整数）を無限枚用意する。<InlineMath math="S_k" /> の切れ目の上側の縁を、<InlineMath math="S_{k+1}" /> の下側の縁に貼り合わせる。<InlineMath math="S_k" /> の上で <InlineMath math="w = \mathrm{Log}\,z + 2\pi ik" /> と定めると、貼り目を越えて連続になる。こうして、らせん階段の形の曲面ができる。</p>
            </ContentBox>
            <p className="leading-relaxed">この曲面は、次の集合と同じものです。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (対数のリーマン面)">
                <p><InlineMath math="X = \{(z, w) \in \mathbb{C}^2 : z = e^w\}" /> はリーマン面で、座標 <InlineMath math="w" /> により <InlineMath math="\mathbb{C}" /> と双正則である。射影 <InlineMath math="(z,w) \mapsto z" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> への普遍被覆である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \mapsto (e^w, w)" /> は <InlineMath math="\mathbb{C}" /> から <InlineMath math="X" /> への同相写像で、逆写像は座標 <InlineMath math="w" /> である。これを唯一のチャートとすれば <InlineMath math="X" /> はリーマン面で、<InlineMath math="\mathbb{C}" /> と双正則である。射影はこの座標で <InlineMath math="w \mapsto e^w" /> と表され、Example 2.2-2 より被覆である。<InlineMath math="\mathbb{C}" /> は単連結なので普遍被覆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">多価だった <InlineMath math="\log z" /> は、<InlineMath math="X" /> 上では座標 <InlineMath math="w" /> そのものという一価な関数になりました。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">対数の場合は、一周するたびに新しいシートに移り、どこまでも続きました。平方根では様子が変わり、2周すると元に戻ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平方根のリーマン面</h2>
            <p className="leading-relaxed">平方根では、2枚のシートを互い違いに貼ります。</p>

            <ContentBox type="example" title="Example 3.2-2 (平方根の曲面の貼り合わせ)">
                <p>切れ目を入れた平面を2枚 <InlineMath math="S_0, S_1" /> 用意し、<InlineMath math="S_0" /> の上側の縁を <InlineMath math="S_1" /> の下側の縁に、<InlineMath math="S_1" /> の上側の縁を <InlineMath math="S_0" /> の下側の縁に貼る。<InlineMath math="S_0" /> では <InlineMath math="w" /> を主値の平方根、<InlineMath math="S_1" /> ではその <InlineMath math="-1" /> 倍とすると連続になる。最後に原点を1点だけ付け加える。</p>
            </ContentBox>
            <p className="leading-relaxed">式で書けば、これは放物線型の曲線です。</p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (平方根のリーマン面)">
                <p><InlineMath math="Y = \{(z, w) \in \mathbb{C}^2 : w^2 = z\}" /> は座標 <InlineMath math="w" /> により <InlineMath math="\mathbb{C}" /> と双正則なリーマン面である。射影 <InlineMath math="z" /> は、原点以外では2対1の被覆で、原点では2つのシートが1点で合流する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="w \mapsto (w^2, w)" /> は <InlineMath math="\mathbb{C}" /> から <InlineMath math="Y" /> への同相写像で、逆は座標 <InlineMath math="w" /> である。射影は <InlineMath math="w \mapsto w^2" /> となる。<InlineMath math="z \ne 0" /> の逆像は <InlineMath math="\pm w" /> の2点で、<InlineMath math="w \ne 0" /> では局所同相である。<InlineMath math="z = 0" /> の逆像は1点である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">原点では <InlineMath math="z" /> は座標になりませんが、<InlineMath math="w" /> は座標になります。分枝点を付け加えることができるのは、このためです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">2つの例はどちらも、2変数の方程式の解の集合として表せました。この見方を一般の多項式に広げます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">平面代数曲線</h2>
            <p className="leading-relaxed">多項式 <InlineMath math="P(z,w)" /> の零点集合も、特異点がなければリーマン面になります。必要なのは正則な陰関数定理です。</p>

            <ContentBox type="lemma" title="Lemma 3.2-1 (正則な陰関数定理)">
                <p><InlineMath math="P" /> を2変数多項式、<InlineMath math="P(a,b) = 0" />、<InlineMath math="\partial_w P(a,b) \ne 0" /> とする。<InlineMath math="a" /> の近傍の正則関数 <InlineMath math="g" /> と <InlineMath math="r > 0" /> があって、<InlineMath math="|z - a|" /> が小さいとき、<InlineMath math="|w - b| < r" /> における <InlineMath math="P(z,w) = 0" /> の解は</p>
                <BlockMath math="w = g(z)" />
                <p>ただ1つである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="b" /> は <InlineMath math="w \mapsto P(a,w)" /> の1位の零点なので、<InlineMath math="r > 0" /> を、閉円板 <InlineMath math="|w - b| \le r" /> の零点が <InlineMath math="b" /> だけとなるようにとる。円周 <InlineMath math="C" /> 上で <InlineMath math="P(a,w) \ne 0" /> だから、<InlineMath math="z" /> が <InlineMath math="a" /> に近ければ <InlineMath math="C" /> 上で <InlineMath math="P(z,w) \ne 0" /> である。偏角の原理より、円内の零点の個数は</p>
                <BlockMath math="N(z) = \frac{1}{2\pi i}\oint_C \frac{\partial_w P(z,w)}{P(z,w)}\,dw" />
                <p>で、<InlineMath math="z" /> の連続関数かつ整数値だから <InlineMath math="N(z) = N(a) = 1" /> である。その唯一の零点は</p>
                <BlockMath math="g(z) = \frac{1}{2\pi i}\oint_C w\,\frac{\partial_w P(z,w)}{P(z,w)}\,dw" />
                <p>で与えられる。被積分関数は <InlineMath math="z" /> について正則なので、<InlineMath math="g" /> は正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを使うと、曲線の各点で局所座標が取れます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (非特異曲線)">
                <p>多項式 <InlineMath math="P" /> の零点集合 <InlineMath math="C = \{P = 0\} \subset \mathbb{C}^2" /> が連結で、<InlineMath math="C" /> の各点で <InlineMath math="(\partial_z P, \partial_w P) \ne (0,0)" /> とする。このとき <InlineMath math="C" /> はリーマン面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\partial_w P \ne 0" /> の点の近くでは Lemma 3.2-1 より <InlineMath math="C" /> は <InlineMath math="w = g(z)" /> のグラフで、<InlineMath math="z" /> をチャートにとる。<InlineMath math="\partial_z P \ne 0" /> の点の近くでは <InlineMath math="z = h(w)" /> と書けて <InlineMath math="w" /> をチャートにとる。両方が使える点では、座標変換は <InlineMath math="w = g(z)" /> とその逆 <InlineMath math="z = h(w)" /> で、いずれも正則である。同じ種類のチャート同士の変換は恒等写像である。ハウスドルフ性は <InlineMath math="\mathbb{C}^2" /> から受け継ぐ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">分岐する点は <InlineMath math="\partial_w P = 0" /> の点で、そこでは <InlineMath math="w" /> が座標になります。</p>

            <ContentBox type="example" title="Example 3.2-3 (楕円曲線のアフィン部分)">
                <p><InlineMath math="P = w^2 - (z-1)(z-2)(z-3)" /> とする。<InlineMath math="\partial_w P = 2w = 0" /> の点では <InlineMath math="z \in \{1,2,3\}" /> で、そこでは右辺の導関数が <InlineMath math="0" /> でないから <InlineMath math="\partial_z P \ne 0" /> である。よって <InlineMath math="C" /> はリーマン面である。射影 <InlineMath math="z" /> は2対1で、<InlineMath math="z = 1, 2, 3" /> で分岐する。切断を <InlineMath math="[1,2]" /> と <InlineMath math="[3,\infty)" /> に入れた2枚を貼ると、無限遠を加えてトーラスの形になる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="特異点がある場合">
                <p><InlineMath math="w^2 = z^2(z+1)" /> の原点では2つの偏微分がともに <InlineMath math="0" /> で、曲線は自分自身と交わります。このままではリーマン面ではありません。交点を2つの点に分離する操作（正規化）を行えば、リーマン面が得られます。代数幾何学では、この操作を特異点解消と呼びます。</p>
            </ContentBox>
            <p className="leading-relaxed">抽象的な定義が、多価関数や代数方程式という具体的な対象を含んでいることを確かめました。次節では、無限遠点を加えて面を閉じます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>対数のリーマン面は <InlineMath math="\mathbb{C}" /> と双正則で、射影は普遍被覆である（Proposition 3.2-1）。</li>
                    <li>平方根のリーマン面では、原点で2枚のシートが合流する（Proposition 3.2-2）。</li>
                    <li>非特異な平面代数曲線はリーマン面である（Lemma 3.2-1、Theorem 3.2-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
