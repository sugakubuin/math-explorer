import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GeodesicCompleteness() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                Theorem 6.1-2 が保証する測地線は、局所的なものです。測地線は、どこまで延ばせるのでしょうか。原点を除いた平面では、原点に向かう直線は、有限の時間で、曲面から出てしまいます。この節では、すべての測地線が、無限に延長できる性質（測地的完備性）を定義し、その十分条件を示します。さらに、完備性と最短測地線の存在を結ぶホップ＝リノウの定理を、概説します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">測地的完備性</h2>

            <p className="leading-relaxed">
                測地線が、どこまでも延長できる曲面を、完備といいます。
            </p>

            <ContentBox type="definition" title="Definition 6.3-1 (測地的完備性)">
                <p>正則曲面 <InlineMath math="S" /> が<b>測地的に完備（geodesically complete）</b>であるとは、<InlineMath math="S" /> 上の任意の測地線が、定義域を、実数全体 <InlineMath math="\mathbb{R}" /> に延長できることをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (完備な曲面と完備でない曲面)">
                <p>平面、球面（Proposition 6.2-1 の <InlineMath math="c(t)" /> は、すべての <InlineMath math="t" /> で定義される）、円柱（Example 6.1-4）は、完備である。一方、原点を除いた平面 <InlineMath math="\mathbb{R}^2 \setminus \{0\}" /> では、測地線 <InlineMath math="\gamma(t) = (1 - t, 0)" /> は、<InlineMath math="t = 1" /> で原点に達し、<InlineMath math="t \ge 1" /> に延長できないから、完備でない。開円板も、同様に完備でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                完備性の、扱いやすい十分条件は、曲面が空間の閉集合であることです。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (閉集合である曲面は完備)">
                <p>正則曲面 <InlineMath math="S \subset \mathbb{R}^3" /> が、<InlineMath math="\mathbb{R}^3" /> の閉集合ならば、<InlineMath math="S" /> は測地的に完備である。特に、コンパクトな正則曲面は完備である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単位速度の測地線 <InlineMath math="\gamma: [0, T) \to S" /> が、これ以上延長できない（極大である）ものとし、<InlineMath math="T < \infty" /> と仮定して矛盾を導く。<InlineMath math="|\gamma'| = 1" /> であるから、<InlineMath math="|\gamma(t) - \gamma(s)| \le |t - s|" /> で、<InlineMath math="\gamma(t)" /> は、<InlineMath math="t \to T" /> でコーシー列をなし、極限 <InlineMath math="q \in \mathbb{R}^3" /> に収束する。<InlineMath math="S" /> は閉集合であるから <InlineMath math="q \in S" /> である。</p>
                <p className="mt-4"><InlineMath math="q" /> のまわりの局所座標をとる。測地線の方程式（Theorem 6.1-1）の右辺は <InlineMath math="C^\infty" /> 級であるから、初期値が、<InlineMath math="q" /> のコンパクトな近傍 <InlineMath math="W" /> と単位ベクトル全体を動く範囲では、ピカール・リンデレーフの定理の存在時間を、<InlineMath math="W" /> 上で一様な <InlineMath math="\varepsilon > 0" /> にとれる。<InlineMath math="T - t_0 < \varepsilon/2" /> かつ <InlineMath math="\gamma(t_0) \in W" /> となる <InlineMath math="t_0" /> をとる。点 <InlineMath math="\gamma(t_0)" /> から、方向 <InlineMath math="\gamma'(t_0)" /> に出る測地線は、<InlineMath math="[t_0, t_0 + \varepsilon)" /> で定義される。一意性により、これは <InlineMath math="\gamma" /> と一致し、<InlineMath math="T" /> を超えて延長する。これは、<InlineMath math="\gamma" /> の極大性に反する。負の方向も、同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-2 (閉集合である曲面の例)">
                <p>球面、トーラスは、コンパクトであるから、完備である。単一葉双曲面 <InlineMath math="x^2 + y^2 - z^2 = 1" /> は、閉集合であるが、コンパクトでない。それでも、Proposition 6.3-1 により、完備である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">内的距離とホップ＝リノウの定理</h2>

            <p className="leading-relaxed">
                曲面の中で、2 点の間の距離を、2 点を結ぶ曲面上の曲線の長さの下限として、定義します。
            </p>

            <ContentBox type="definition" title="Definition 6.3-2 (内的距離)">
                <p>連結な正則曲面 <InlineMath math="S" /> 上の 2 点 <InlineMath math="p, q" /> に対し、</p>
                <BlockMath math="d(p, q) = \inf\{L(\gamma)\ :\ \gamma \in \mathcal{C}(p, q)\}" />
                <p>を、<b>内的距離（intrinsic distance）</b>という。ここで <InlineMath math="\mathcal{C}(p, q)" /> は、<InlineMath math="p" /> と <InlineMath math="q" /> を結ぶ区分的に滑らかな曲線全体の集合である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (球面と円柱の内的距離)">
                <p>半径 <InlineMath math="r" /> の球面では、<InlineMath math="d(p, q) = r\arccos(\langle p, q \rangle/r^2)" />（大円の弧の長さ）である。円柱 <InlineMath math="\sigma(u, v) = (\cos v, \sin v, u)" /> では、<InlineMath math="p = \sigma(0, 0)" /> と <InlineMath math="q = \sigma(a, b)" />（<InlineMath math="|b| \le \pi" />）の距離は、<InlineMath math="d = \sqrt{a^2 + b^2}" /> である（展開して直線で結ぶ）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                内的距離は、距離の公理を満たします。
            </p>

            <ContentBox type="proposition" title="Proposition 6.3-2 (内的距離は距離)">
                <p>連結な正則曲面上で、<InlineMath math="d" /> は距離の公理を満たす。さらに、<InlineMath math="d(p, q) \ge |p - q|" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>対称性は、曲線を逆向きにたどることによる。三角不等式は、<InlineMath math="p" /> から <InlineMath math="q" /> への曲線と、<InlineMath math="q" /> から <InlineMath math="r" /> への曲線を、つなげて得る曲線の長さの下限をとることによる。<InlineMath math="p" /> と <InlineMath math="q" /> を結ぶ曲線の長さは、弦の長さ <InlineMath math="|p - q|" /> 以上であるから、<InlineMath math="d(p, q) \ge |p - q|" /> で、特に <InlineMath math="p \ne q" /> のとき <InlineMath math="d(p, q) > 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                完備性を、距離空間としての性質と、最短測地線の存在に結びつけるのが、ホップ＝リノウの定理です。
            </p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (ホップ＝リノウの定理)">
                <p>連結な正則曲面 <InlineMath math="S" /> について、次の 3 つは同値である。</p>
                <p>(1) <InlineMath math="S" /> は、測地的に完備である。</p>
                <p>(2) <InlineMath math="(S, d)" /> は、完備な距離空間である。</p>
                <p>(3) <InlineMath math="(S, d)" /> の有界閉集合は、コンパクトである。</p>
                <p>さらに、これらが成り立つとき、任意の 2 点 <InlineMath math="p, q" /> に対し、長さが <InlineMath math="d(p, q)" /> に等しい測地線が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略のみを述べる。鍵となるのは、(1) から最短測地線の存在を導く部分である。<InlineMath math="p" /> を固定する。十分小さい <InlineMath math="\delta > 0" /> に対して、<InlineMath math="p" /> から出る測地線が、半径 <InlineMath math="\delta" /> の測地円を描き、<InlineMath math="d(p, q) < \delta" /> の点 <InlineMath math="q" /> には、最短測地線がある（Theorem 6.1-2 と、ガウスの補題による）。<InlineMath math="d(p, q) = D" /> として、<InlineMath math="p" /> から <InlineMath math="q" /> へ、距離 <InlineMath math="\delta" /> だけ進んだ測地円上で、<InlineMath math="q" /> に最も近い点 <InlineMath math="x" /> をとり、<InlineMath math="d(p, x) + d(x, q) = D" /> を示す。完備性により、<InlineMath math="p" /> から <InlineMath math="x" /> を通る測地線を <InlineMath math="D" /> まで延長でき、それが <InlineMath math="q" /> に到達することを、連続性の議論で示す。(1) から (3) は、最短測地線の存在から、<InlineMath math="d(p, \cdot) \le R" /> の点が、<InlineMath math="p" /> から出る単位速度の測地線の、<InlineMath math="[0, R]" /> での像に含まれることによる（コンパクト集合の連続像）。(3) から (2) は、コーシー列が有界で、コンパクト性から収束部分列をもつことによる。(2) から (1) は、有限の時間で止まる測地線が、コーシー列を作り、その極限から、測地線を延長できることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-4 (完備でない曲面と最短測地線)">
                <p>原点を除いた平面では、2 点 <InlineMath math="(1, 0)" /> と <InlineMath math="(-1, 0)" /> の内的距離は <InlineMath math="2" /> であるが、長さ <InlineMath math="2" /> の曲線は、原点を通る線分しかなく、曲面上にない。したがって、最短測地線は存在しない。これは、完備でない曲面で、Theorem 6.3-1 の「さらに」の部分が成り立たない例である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 6.3-1 と Theorem 6.3-1 を合わせると、コンパクトな曲面については、次の結論が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 6.3-1 (コンパクト曲面の最短測地線)">
                <p>連結でコンパクトな正則曲面の、任意の 2 点は、長さが内的距離に等しい測地線で結べる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コンパクトな曲面は、<InlineMath math="\mathbb{R}^3" /> の閉集合であるから、Proposition 6.3-1 により完備である。Theorem 6.3-1 を適用すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                直前の結果を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.3-5 (球面の対蹠点)">
                <p>球面上の対蹠点 <InlineMath math="p, -p" /> を結ぶ最短測地線は、<InlineMath math="p" /> を通る、どの大円の半周でもよく、無数に存在し、長さは <InlineMath math="\pi r" /> である。一意とは限らない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの内容について、補足を述べます。
            </p>

            <ContentBox type="remark" title="完備性の意義と高次元への展望">
                <p>ホップ＝リノウの定理は、「曲面を、有限の時間で抜け出すことができない」という幾何学的性質が、距離空間としての完備性という、位相的な性質と同値であることを表します。この定理は、一般のリーマン多様体でも成り立ち、リーマン幾何学の中心的な道具です。たとえば、完備でガウス曲率が、正の定数以上の曲面は、コンパクトで、直径が <InlineMath math="\pi/\sqrt{K_0}" /> 以下であることが知られています（ボネ＝マイヤーズの定理）。次の章のガウス＝ボンネの定理は、曲面の大域的な位相が、曲率の積分で決まることを示します。そこでも、コンパクト曲面（完備な曲面）が主役になります。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「測地的完備性の概念」の内容を、次にまとめます。次の第7章では「ガウス＝ボンネの定理」を学びます。
            </p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>すべての測地線が <InlineMath math="\mathbb{R}" /> に延長できる曲面を、測地的に完備という。<InlineMath math="\mathbb{R}^3" /> の閉集合である曲面は完備である（Definition 6.3-1、Proposition 6.3-1）。</li>
                    <li>内的距離 <InlineMath math="d" /> は距離で、完備性は、距離空間の完備性・有界閉集合のコンパクト性と同値である（Definition 6.3-2、Theorem 6.3-1）。</li>
                    <li>完備な曲面では、任意の 2 点を結ぶ最短測地線が存在する。コンパクト曲面は完備である（Theorem 6.3-1、Corollary 6.3-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
