import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function UniformizationTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマンの写像定理は、平面の単連結領域を分類しました。同じ分類が、抽象的なリーマン面すべてに対して成り立ちます。これが一様化定理で、複素解析の最も深い定理の1つです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">リーマンの写像定理は、平面内の領域という制限の下での結果でした。抽象的なリーマン面には、埋め込まれる平面がありません。それでも単連結であれば、3種類の標準的な面のどれかになります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定理の主張</h2>

            <ContentBox type="theorem" title="Theorem 6.5-1 (一様化定理)">
                <p>単連結なリーマン面は、次の3つのいずれか1つに双正則である。</p>
                <BlockMath math="\hat{\mathbb{C}}, \quad \mathbb{C}, \quad \mathbb{D}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>3つが互いに双正則でないことは Proposition 6.5-1 で示す。存在は深い定理で、ここでは概略を述べる。コンパクトな場合、1点にだけ1位の極をもつ有理型関数を、調和関数の存在理論（ディリクレの原理やペロンの方法）で構成すると、球面への双正則写像になる。コンパクトでない場合は、グリーン関数の有無で分ける。劣調和関数の族の上限として点 <InlineMath math="a" /> のグリーン関数 <InlineMath math="g" /> が存在すれば、単連結性から <InlineMath math="|f| = e^{-g}" /> となる正則関数 <InlineMath math="f" /> が作れ、これが円板への双正則写像になる。グリーン関数が存在しなければ、極を1つもつ調和関数を構成して平面への双正則写像を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">単連結リーマン面は、グリーン関数や有界な正則関数の有無で区別できます。</p>

            <ContentBox type="proposition" title="Proposition 6.5-1 (3つの面の区別)">
                <p><InlineMath math="\hat{\mathbb{C}}" />、<InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{D}" /> は互いに双正則でない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\hat{\mathbb{C}}" /> はコンパクトで他の2つはそうでないので、同相ですらない。双正則写像 <InlineMath math="f : \mathbb{C} \to \mathbb{D}" /> があれば、<InlineMath math="f" /> は有界な整関数となり、リウヴィルの定理より定数で矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\mathbb{C}" /> と <InlineMath math="\mathbb{D}" /> は位相的には同じなのに、複素構造は異なります。</p>

            <ContentBox type="example" title="Example 6.5-1 (型の判定)">
                <p>上半平面、帯状領域、<InlineMath math="\mathbb{C} \setminus (-\infty, 0]" /> はすべて <InlineMath math="\mathbb{D}" /> 型である。<InlineMath math="\mathbb{C} \setminus \{0\}" /> の普遍被覆は指数写像により <InlineMath math="\mathbb{C}" /> 型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単連結でないリーマン面も、被覆をとれば単連結になります。そのため、一様化定理はすべてのリーマン面の構造を理解する鍵になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般のリーマン面への帰結</h2>
            <p className="leading-relaxed">一般の面は、普遍被覆を通して単連結の場合に帰着します。そのために、普遍被覆にも複素構造が入ることを確認します。</p>

            <ContentBox type="proposition" title="Proposition 6.5-2 (普遍被覆の複素構造)">
                <p><InlineMath math="X" /> をリーマン面、<InlineMath math="p : \widetilde{X} \to X" /> を普遍被覆とする。<InlineMath math="p" /> を正則にする複素構造が <InlineMath math="\widetilde{X}" /> にただ1つ入り、被覆変換群 <InlineMath math="\Gamma" /> の元は固定点をもたない双正則写像となる（恒等写像を除く）。さらに次が成り立つ。</p>
                <BlockMath math="X \cong \widetilde{X}/\Gamma" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p" /> が同相に写すシート <InlineMath math="V" /> 上で、<InlineMath math="X" /> のチャート <InlineMath math="\varphi" /> を使い <InlineMath math="\varphi \circ p" /> をチャートとする。座標変換は <InlineMath math="X" /> の座標変換と同じなので正則である。<InlineMath math="p" /> が正則となる構造はこれに限る。被覆変換 <InlineMath math="\sigma" /> は <InlineMath math="p \circ \sigma = p" /> を満たすので、この座標では恒等写像として表され、双正則である。固定点をもつ被覆変換は恒等写像である（3-13 位相幾何学 の Proposition 7.1-1）。普遍被覆では <InlineMath math="\Gamma" /> は各ファイバーに推移的に作用するので（3-13 位相幾何学 の Theorem 7.1-2）、<InlineMath math="p" /> が誘導する <InlineMath math="\widetilde{X}/\Gamma \to X" /> は全単射である。これは局所的に双正則だから、双正則写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平面型の面を調べるには、平行移動のなす群の形を知る必要があります。次の補題で決定します。</p>

            <ContentBox type="lemma" title="Lemma 6.5-1 (平面の離散部分群)">
                <p><InlineMath math="\mathbb{C}" /> の加法群の離散部分群は、次のいずれかである。</p>
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\{0\}" /></li>
                    <li><InlineMath math="\mathbb{Z}\omega" />（<InlineMath math="\omega \ne 0" />）</li>
                    <li>格子 <InlineMath math="\mathbb{Z}\omega_1 + \mathbb{Z}\omega_2" /></li>
                </ul>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G \ne \{0\}" /> を離散部分群とする。有界な範囲の元は有限個だから、絶対値が最小の <InlineMath math="0" /> でない元 <InlineMath math="\omega_1" /> がある。直線 <InlineMath math="\mathbb{R}\omega_1" /> に属する元から <InlineMath math="\omega_1" /> の整数倍を引くと、絶対値が <InlineMath math="|\omega_1|" /> 未満の元にできるので <InlineMath math="0" /> である。よって <InlineMath math="G \cap \mathbb{R}\omega_1 = \mathbb{Z}\omega_1" /> である。</p>
                <p><InlineMath math="G \ne \mathbb{Z}\omega_1" /> とする。直線 <InlineMath math="\mathbb{R}\omega_1" /> の外の元のうち、直線との距離が最小のもの <InlineMath math="\omega_2" /> がとれる（<InlineMath math="\omega_1" /> の整数倍を引けば、有界な範囲で考えられる）。<InlineMath math="s\omega_1 + t\omega_2 \in G" /> から <InlineMath math="\omega_2" /> の整数倍を引くと、<InlineMath math="\omega_2" /> の係数は <InlineMath math="[0, 1)" /> に入る。距離の最小性よりこの係数は <InlineMath math="0" /> で、残りは <InlineMath math="\mathbb{Z}\omega_1" /> に属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\Gamma" /> は基本群 <InlineMath math="\pi_1(X)" /> に同型です。そこで <InlineMath math="\widetilde{X}" /> の型により、面が3種類に分かれます。</p>

            <ContentBox type="theorem" title="Theorem 6.5-2 (型による分類)">
                <p><InlineMath math="X" /> をリーマン面とする。</p>
                <p>(1) <InlineMath math="\widetilde{X} \cong \hat{\mathbb{C}}" /> ならば</p>
                <BlockMath math="X \cong \hat{\mathbb{C}}" />
                <p>である。</p>
                <p>(2) <InlineMath math="\widetilde{X} \cong \mathbb{C}" /> ならば、<InlineMath math="X" /> は <InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{C} \setminus \{0\}" />、複素トーラスのいずれかに双正則である。</p>
                <p>(3) その他の面はすべて</p>
                <BlockMath math="\widetilde{X} \cong \mathbb{D}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) メビウス変換は <InlineMath math="\hat{\mathbb{C}}" /> に必ず固定点をもつので、固定点のない被覆変換は恒等写像のみで、<InlineMath math="\Gamma" /> は自明である。</p>
                <p>(2) <InlineMath math="\mathbb{C}" /> の自己同型は <InlineMath math="az + b" /> で、固定点がないのは <InlineMath math="a = 1" />、<InlineMath math="b \ne 0" /> の平行移動である。よって <InlineMath math="\Gamma" /> は平行移動の量 <InlineMath math="b" /> の全体とみなせる。これは <InlineMath math="0" /> を通るファイバーなので、被覆の性質から離散である。Lemma 6.5-1 より、<InlineMath math="\{0\}" />、<InlineMath math="\mathbb{Z}\omega" />、格子のいずれかである。商はそれぞれ <InlineMath math="\mathbb{C}" />、指数写像 <InlineMath math="z \mapsto e^{2\pi iz/\omega}" /> により <InlineMath math="\mathbb{C} \setminus \{0\}" />、トーラスである。</p>
                <p>(3) は Theorem 6.5-1 の残りの場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">つまり、ほとんどすべてのリーマン面は双曲型です。</p>

            <ContentBox type="example" title="Example 6.5-2 (種数と型)">
                <p>種数 <InlineMath math="0" /> のコンパクト面は球面型、種数 <InlineMath math="1" /> は平面型（トーラス）である。種数 <InlineMath math="2" /> 以上のコンパクト面は、(1)(2) に現れないので円板型である。<InlineMath math="\mathbb{C} \setminus \{0, 1\}" /> も円板型である。</p>
            </ContentBox>
            <p className="leading-relaxed">型の違いは、面の上にどのような計量が入るかの違いとしても現れます。位相、複素構造、幾何学の3つがここで結び付きます。</p>

            <p className="leading-relaxed">円板型の面には、双曲計量が定まります。</p>

            <ContentBox type="corollary" title="Corollary 6.5-1 (定曲率計量の存在)">
                <p>すべてのリーマン面は、定曲率 <InlineMath math="1" />、<InlineMath math="0" />、<InlineMath math="-1" /> のいずれかの完備な共形計量をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>普遍被覆の球面計量、ユークリッド計量、双曲計量をとる。(1) では <InlineMath math="X" /> 自身が球面である。(2) の <InlineMath math="\Gamma" /> は平行移動なのでユークリッド計量を保つ。(3) の <InlineMath math="\Gamma" /> は <InlineMath math="\mathrm{Aut}(\mathbb{D})" /> の部分群で、Theorem 6.2-1 より双曲計量を保つ。よって計量は商 <InlineMath math="X" /> に定まる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の応用は、一様化定理の威力をよく示しています。</p>

            <ContentBox type="example" title="Example 6.5-3 (ピカールの小定理の別証明)">
                <p>整関数 <InlineMath math="f" /> が <InlineMath math="0, 1" /> をとらないとする。<InlineMath math="f : \mathbb{C} \to \mathbb{C} \setminus \{0,1\}" /> は、<InlineMath math="\mathbb{C}" /> が単連結なので普遍被覆 <InlineMath math="\mathbb{D}" /> に持ち上がる。持ち上げは有界な整関数だから定数で、<InlineMath math="f" /> も定数である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="歴史と幾何化">
                <p>一様化定理は、クラインとポアンカレが予想し、1907年にポアンカレとケーベが独立に証明しました。曲面はすべて一定の曲率をもつ幾何を備える、というこの描像の3次元版がサーストンの幾何化予想です。2000年代にペレルマンがリッチフローを使って証明し、ポアンカレ予想も同時に解決されました。</p>
            </ContentBox>
            <p className="leading-relaxed">一様化定理により、リーマン面の研究は3つの標準的な面の上の群の研究に帰着します。第9章ではコンパクトな面を、別の方法で詳しく調べます。</p>

            <ContentBox type="note" title="§6.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>単連結リーマン面は <InlineMath math="\hat{\mathbb{C}}" />、<InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{D}" /> のいずれかである（Theorem 6.5-1）。</li>
                    <li>平面型の面は <InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{C} \setminus \{0\}" />、トーラスに限る（Theorem 6.5-2）。</li>
                    <li>すべてのリーマン面は定曲率の計量をもつ（Corollary 6.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
