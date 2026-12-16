import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FunctionFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第3章で、双有理同値な多様体は同じ関数体をもつことを見ました。一般には、関数体が同じでも形の違う多様体がたくさんあります。</p>

            <p className="leading-relaxed">ところが曲線の場合、非特異で射影的という条件を付けると、曲線は関数体だけから完全に復元できます。この節では、曲線の点を関数体の離散付値環として読み取り、さらに超越次数 <InlineMath math="1" /> の関数体がすべて曲線から得られることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">点と付値環</h2>

            <ContentBox type="definition" title="Definition 5.3-1 (関数体の付値環)">
                <p><InlineMath math="K" /> を <InlineMath math="k" /> 上超越次数 <InlineMath math="1" /> の有限生成拡大とする。<InlineMath math="k \subset V" /> で商体が <InlineMath math="K" /> の離散付値環 <InlineMath math="V" /> を、<InlineMath math="K/k" /> の<b>素点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (有理関数体の素点)">
                <p><InlineMath math="K = k(t)" /> では、<InlineMath math="k[t]_{(t - a)}" />（<InlineMath math="a \in k" />）と <InlineMath math="k[1/t]_{(1/t)}" /> が素点である。これらは <InlineMath math="\mathbb{P}^1" /> の点に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">点の局所環は、関数体の中の離散付値環でした。逆に、体の言葉だけで定まる離散付値環は、必ず曲線の点から来るでしょうか。射影的な曲線では、答えは「はい」です。点が欠けていないことが、射影性の役割です。</p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (点と素点の対応)">
                <p><InlineMath math="C" /> を非特異射影曲線とする。<InlineMath math="P \mapsto \mathcal{O}_{C,P}" /> は、<InlineMath math="C" /> の点と <InlineMath math="k(C)/k" /> の素点の 1 対 1 対応である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>単射：<InlineMath math="P \neq Q" /> を含むアフィン開集合 <InlineMath math="U" /> をとる。<InlineMath math="f(P) = 0" />、<InlineMath math="f(Q) \neq 0" /> の <InlineMath math="f \in k[U]" /> があり、<InlineMath math="f \in \mathfrak{m}_P" /> だが <InlineMath math="1/f \in \mathcal{O}_Q" /> である。<InlineMath math="\mathcal{O}_P = \mathcal{O}_Q" /> なら矛盾する。</p>
                <p className="mt-2">全射：<InlineMath math="V" /> を素点とし、<InlineMath math="C \subset \mathbb{P}^n" /> とする。<InlineMath math="C" /> 上で恒等的に <InlineMath math="0" /> でない座標の比の付値を比べ、値が最小となる座標 <InlineMath math="x_j" /> をとると、すべての <InlineMath math="x_i / x_j" /> が <InlineMath math="V" /> に入る。よって <InlineMath math="U_j = C \cap \{ x_j \neq 0 \}" /> の座標環は <InlineMath math="V" /> に含まれる。<InlineMath math="\mathfrak{p} = \mathfrak{m}_V \cap k[U_j]" /> が <InlineMath math="0" /> なら <InlineMath math="K \subset V" /> となるので、<InlineMath math="\mathfrak{p}" /> はある点 <InlineMath math="P" /> の極大イデアルである。よって <InlineMath math="\mathcal{O}_P \subset V" /> で、DVR は体でない部分環としては極大なので <InlineMath math="\mathcal{O}_P = V" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">点と付値環が対応すると、関数の値の「行き先」がいつでも決められます。射影空間の座標は定数倍してよいので、極があっても全体を一意化元の冪で割れば値が定まります。</p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (有理写像の延長)">
                <p><InlineMath math="C" /> を非特異曲線とする。有理写像 <InlineMath math="\varphi : C \dashrightarrow \mathbb{P}^n" /> は、<InlineMath math="C" /> 全体で定義された射に一意に延びる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\varphi = (f_0 : \cdots : f_n)" />（<InlineMath math="f_i \in k(C)" />）とする。点 <InlineMath math="P" /> で、<InlineMath math="\mathrm{ord}_P f_j" /> が最小の <InlineMath math="j" /> で割ると、すべての <InlineMath math="f_i/f_j" /> が <InlineMath math="\mathcal{O}_P" /> に入り、<InlineMath math="j" /> 番目は <InlineMath math="1" /> なので、<InlineMath math="P" /> の近くで定義される。一意性は Lemma 3.4-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果は高次元では成り立ちません。曲線でも、特異点があると成り立たないことがあります。非特異性の仮定は本質的です。</p>

            <ContentBox type="example" title="Example 5.3-2 (尖点での延長の失敗)">
                <p>尖点曲線 <InlineMath math="y^2 = x^3" /> から <InlineMath math="\mathbb{P}^1" /> への有理写像 <InlineMath math="(x, y) \mapsto (x : y)" /> は、正規化の上では <InlineMath math="t \mapsto (1 : t)" /> と延びる。しかし尖点曲線の原点では <InlineMath math="y/x = t" /> も <InlineMath math="x/y = 1/t" /> も局所環に入らないので、射に延びない。</p>
            </ContentBox>

            <p className="leading-relaxed">延長定理を両方向に使うと、非特異射影曲線については、双有理という粗い分類と、同型という細かい分類が一致することがわかります。</p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (双有理同値と同型)">
                <p>非特異射影曲線 <InlineMath math="C" />、<InlineMath math="C'" /> が双有理同値ならば、同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>互いに逆な有理写像は、Theorem 5.3-2 により射に延びる。合成は稠密な開集合上で恒等なので、Lemma 3.4-1 により恒等写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非特異射影モデル</h2>

            <p className="leading-relaxed">ここまでで、曲線があれば関数体が定まり、曲線は関数体で決まることがわかりました。残るは存在です。どんな超越次数 <InlineMath math="1" /> の関数体にも、対応する非特異射影曲線があることを示します。</p>

            <p className="leading-relaxed">素朴には、方程式で曲線を作って特異点を解消すればよいのですが、ここでは第4章の整閉包を使い、2 枚の非特異なアフィン曲線を貼り合わせる形で構成します。</p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (非特異射影モデルの存在)">
                <p><InlineMath math="K" /> を <InlineMath math="k" /> 上超越次数 <InlineMath math="1" /> の有限生成拡大とする。<InlineMath math="k(C) \cong K" /> となる非特異射影曲線 <InlineMath math="C" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>超越元 <InlineMath math="x" /> をとり、<InlineMath math="k[x]" /> と <InlineMath math="k[1/x]" /> の <InlineMath math="K" /> での整閉包を <InlineMath math="B_1" />、<InlineMath math="B_2" /> とする。これらは有限生成で（Theorem 4.4-2）、非特異なアフィン曲線 <InlineMath math="C_1" />、<InlineMath math="C_2" /> の座標環になる。射影閉包 <InlineMath math="Y_i" /> をとり、<InlineMath math="C_1" /> の稠密開集合から <InlineMath math="Y_1 \times Y_2" /> への対角の写像の像の閉包を <InlineMath math="Y" /> とする。<InlineMath math="Y_1 \times Y_2" /> は射影多様体なので（Theorem 3.5-1）、<InlineMath math="Y" /> は射影曲線で、<InlineMath math="k(Y) = K" /> である。</p>
                <p className="mt-2"><InlineMath math="y \in Y" /> とする。<InlineMath math="\mathcal{O}_{Y,y}" /> を支配する付値環 <InlineMath math="V" /> をとる（4-12 可換環論 の Theorem 5.1-2）。<InlineMath math="x" /> か <InlineMath math="1/x" /> は <InlineMath math="V" /> に入るので、<InlineMath math="x \in V" /> とする。整閉性より <InlineMath math="B_1 \subset V" /> で、<InlineMath math="\mathfrak{m}_V \cap B_1" /> は <InlineMath math="0" /> でないので、ある点 <InlineMath math="Q \in C_1" /> の極大イデアルである。よって <InlineMath math="V = \mathcal{O}_{C_1,Q}" /> は DVR である。</p>
                <p className="mt-2"><InlineMath math="Q" /> の近くで <InlineMath math="C_1 \dashrightarrow Y_2" /> は射に延び（Theorem 5.3-2）、<InlineMath math="Q" /> を <InlineMath math="Y" /> の点 <InlineMath math="y'" /> に写す。<InlineMath math="\mathcal{O}_{Y,y'}" /> も <InlineMath math="V" /> に支配される。<InlineMath math="y" />、<InlineMath math="y'" /> を含むアフィン開集合の座標環で中心を比べると <InlineMath math="y = y'" /> である。</p>
                <p className="mt-2">射影 <InlineMath math="Y \to Y_1" /> は <InlineMath math="y" /> を <InlineMath math="Q" /> に写すので、<InlineMath math="V = \mathcal{O}_{Y_1,Q} \subset \mathcal{O}_{Y,y} \subset V" /> である。よって <InlineMath math="\mathcal{O}_{Y,y} = V" /> は DVR で、<InlineMath math="Y" /> は非特異である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">一意性と存在がそろいました。射についても対応が成り立つので、曲線の分類は、超越次数 <InlineMath math="1" /> の体の分類とまったく同じ問題になります。</p>

            <ContentBox type="corollary" title="Corollary 5.3-2 (曲線と関数体の対応)">
                <p>非特異射影曲線の間の非定数射 <InlineMath math="C \to C'" /> と、<InlineMath math="k" /> 上の体の埋め込み <InlineMath math="k(C') \to k(C)" /> は 1 対 1 に対応する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>非定数射の像は 1 点でないので稠密である（Proposition 5.1-1）。Theorem 3.4-2 により、支配的な有理写像と体の埋め込みは対応し、有理写像は射に延びる（Theorem 5.3-2）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">対応の一番簡単な例は、有理関数体です。体の拡大と、曲線の間の写像が、どのように対応するかも見てください。</p>

            <ContentBox type="example" title="Example 5.3-3 (有理関数体に対応する曲線)">
                <p><InlineMath math="K = k(t)" /> の非特異射影モデルは <InlineMath math="\mathbb{P}^1" /> である。たとえば <InlineMath math="x = t^2" /> をとる埋め込み <InlineMath math="k(x) \subset k(t)" /> は、<InlineMath math="2" /> 重被覆 <InlineMath math="\mathbb{P}^1 \to \mathbb{P}^1" /> に対応する。</p>
            </ContentBox>

            <p className="leading-relaxed">特異な曲線を扱うときも、この対応は役立ちます。正規化によって非特異なモデルに移れば、関数体を変えずに調べられます。</p>

            <ContentBox type="remark" title="特異曲線との関係">
                <p>特異な射影曲線 <InlineMath math="C" /> にも、同じ関数体の非特異射影曲線が 1 つだけ対応します。これは <InlineMath math="C" /> の正規化です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、非特異射影曲線と超越次数 <InlineMath math="1" /> の関数体が同じものであることを示しました。次の節では、曲線の上の関数を、零点と極の配置から調べます。</p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非特異射影曲線の点は、関数体の素点に対応する。</li>
                    <li>非特異曲線からの有理写像は射に延び、超越次数 1 の関数体は必ず非特異射影モデルをもつ。</li>
                    <li>曲線の非定数射は、体の埋め込みに対応する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
