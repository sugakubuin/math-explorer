import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SpecialFeaturesOfThreeManifolds() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">3次元は、微分トポロジーの中で、特別な位置を占めます。ホイットニーのトリックが使えず、高次元のようなハンドルの打ち消しはできませんが、4次元のような病理的な現象は起こらず、多様体は、幾何構造によって、きれいに分類されると期待されます（幾何化予想、ペレルマンの定理）。本節では、3次元多様体を調べる基本的な道具である、ヘーガード分解を、モース理論から導き、3次元の特殊性を整理します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ヘーガード分解</h2>

            <p className="leading-relaxed">3次元の閉多様体のモース関数を、Lemma 7.1-1 と同様に、極値が1つずつになるように整えると、ハンドル体という標準的な部品の貼り合わせが得られます。</p>

            <ContentBox type="definition" title="Definition 7.2-1 (ハンドル体とヘーガード分解)">
                <p>3次元の<b>種数 <InlineMath math="g" /> のハンドル体</b>（handlebody）<InlineMath math="H_g" /> とは、0ハンドル <InlineMath math="D^3" /> に、<InlineMath math="g" /> 個の1ハンドルを、向き付け可能な形で接着して得られる、境界つきの3次元多様体である。境界 <InlineMath math="\partial H_g" /> は、種数 <InlineMath math="g" /> の閉曲面 <InlineMath math="\Sigma_g" /> である。向き付けられた閉3次元多様体 <InlineMath math="M" /> が、2つの種数 <InlineMath math="g" /> のハンドル体を、境界の微分同相 <InlineMath math="\Sigma_g \to \Sigma_g" /> で貼り合わせたものと微分同相であるとき、この表示を、種数 <InlineMath math="g" /> の<b>ヘーガード分解</b>（Heegaard splitting）という。</p>
            </ContentBox>

            <p className="leading-relaxed">低い種数のハンドル体を確認します。</p>

            <ContentBox type="example" title="Example 7.2-1 (低い種数のハンドル体)">
                <p><InlineMath math="H_0 = D^3" />（境界 <InlineMath math="S^2" />）、<InlineMath math="H_1 = S^1 \times D^2" />（ソリッドトーラス、境界 <InlineMath math="T^2" />）である。種数 <InlineMath math="g" /> のハンドル体は、<InlineMath math="g" /> 個のソリッドトーラスを、境界の円板で繋いだもの（境界連結和）と見なせる。</p>
            </ContentBox>

            <p className="leading-relaxed">次の定理が、すべての3次元閉多様体が、ヘーガード分解をもつことを述べます。</p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (ヘーガード分解の存在)">
                <p>向き付けられた連結な閉3次元多様体 <InlineMath math="M" /> は、あるヘーガード分解をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>Corollary 3.1-1 と Proposition 3.3-1 により、臨界値が相異なるモース関数 <InlineMath math="f" /> をとり、Lemma 7.1-1 と同様に、ハンドルを並べ替えて、<InlineMath math="c_0 = c_3 = 1" /> にする。指数 <InlineMath math="1" /> の臨界点と指数 <InlineMath math="2" /> の臨界点の間の値 <InlineMath math="a" /> を正則値としてとる。<InlineMath math="M^a" /> は、0ハンドルと <InlineMath math="c_1" /> 個の1ハンドルからなるので、種数 <InlineMath math="c_1" /> のハンドル体 <InlineMath math="H_{c_1}" /> で（向き付け可能性は、<InlineMath math="M" /> が向き付けられていることから）ある。<InlineMath math="-f" /> に対して、同じ議論をすると、<InlineMath math="f^{-1}([a, \infty))" /> は、種数 <InlineMath math="c_2" /> のハンドル体である。2つの共通の境界 <InlineMath math="f^{-1}(a)" /> は、閉曲面で、種数が <InlineMath math="c_1" /> にも <InlineMath math="c_2" /> にも等しいので、<InlineMath math="c_1 = c_2 = g" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ヘーガード分解の具体例を見ます。</p>

            <ContentBox type="example" title="Example 7.2-2 (3次元球面とレンズ空間)">
                <p><InlineMath math="S^3 \subset \mathbb{C}^2" /> は、<InlineMath math="\{|z_1| \le |z_2|\}" /> と <InlineMath math="\{|z_1| \ge |z_2|\}" /> の、2つのソリッドトーラスの貼り合わせで、種数 <InlineMath math="1" /> のヘーガード分解をもつ。一般に、レンズ空間 <InlineMath math="L(p, q)" />（4-9 代数的トポロジー の Definition 5.4-1）は、種数 <InlineMath math="1" /> のヘーガード分解をもち、<InlineMath math="H_1(L(p, q)) \cong \mathbb{Z}/p" /> である（4-9 代数的トポロジー の Proposition 5.4-3）。3次元トーラス <InlineMath math="T^3" /> は、種数 <InlineMath math="3" /> のヘーガード分解をもつ。</p>
            </ContentBox>

            <p className="leading-relaxed">最も簡単な場合として、種数 <InlineMath math="0" /> のヘーガード分解をもつ多様体は、球面です。</p>

            <ContentBox type="proposition" title="Proposition 7.2-2 (種数0のヘーガード分解)">
                <p>種数 <InlineMath math="0" /> のヘーガード分解をもつ閉3次元多様体は、<InlineMath math="S^3" /> に同相である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>種数 <InlineMath math="0" /> のハンドル体は <InlineMath math="D^3" /> なので、<InlineMath math="M = D^3 \cup_h D^3" />（<InlineMath math="h : S^2 \to S^2" /> は微分同相）である。Lemma 3.5-1 により、<InlineMath math="h" /> は <InlineMath math="D^3" /> 上の同相写像に拡張するので、<InlineMath math="M" /> は <InlineMath math="D^3 \cup_{\mathrm{id}} D^3 = S^3" /> に同相である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ポアンカレ予想との関係を確認します。</p>

            <ContentBox type="example" title="Example 7.2-3 (ヘーガード種数とポアンカレ予想)">
                <p>ポアンカレ予想（単連結な閉3次元多様体は <InlineMath math="S^3" /> に同相）は、ヘーガード種数による帰納法では、解けない。種数 <InlineMath math="0" /> は、Proposition 7.2-2 で解決する。種数 <InlineMath math="1" /> では、<InlineMath math="M" /> はレンズ空間で、<InlineMath math="\pi_1 = \mathbb{Z}/p" /> なので、単連結なら <InlineMath math="p = 1" /> となり <InlineMath math="S^3" /> である。種数 <InlineMath math="2" /> 以上では、この議論は破綻する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">3次元の特殊性</h2>

            <p className="leading-relaxed">3次元多様体には、他の次元にない、次のような性質があります。</p>

            <ContentBox type="proposition" title="Proposition 7.2-3 (3次元多様体の位相的な制約)">
                <p><InlineMath math="M" /> を、向き付けられた連結な閉3次元多様体とする。このとき、次が成り立つ。</p>
                <p>(1) <InlineMath math="\chi(M) = 0" /> である。</p>
                <p>(2) <InlineMath math="b_0 = b_3 = 1" />、<InlineMath math="b_1 = b_2" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2) は、連結性と向き付け可能性（4-9 代数的トポロジー の Theorem 7.1-1）、ポアンカレ双対性（4-9 代数的トポロジー の Corollary 7.2-1）による。(1) は、(2) から <InlineMath math="\chi(M) = b_0 - b_1 + b_2 - b_3 = 0" /> となる（Corollary 4.4-1 (1) と同じ）。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">球面と区別される最も簡単な例を見ます。</p>

            <ContentBox type="example" title={<span>Example 7.2-4 (<InlineMath math="S^2 \times S^1" />)</span>}>
                <p><InlineMath math="S^2 \times S^1" /> は、向き付けられた閉3次元多様体で、<InlineMath math="b_0 = b_3 = 1" />、<InlineMath math="b_1 = b_2 = 1" /> である（キュネットの公式、4-9 代数的トポロジー の Theorem 7.4-3）。これは、<InlineMath math="S^3" /> と区別される最も簡単な例で、種数 <InlineMath math="1" /> のヘーガード分解 <InlineMath math="S^1 \times D^2 \cup_{\mathrm{id}} S^1 \times D^2" /> をもつ。基本群は <InlineMath math="\mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">手術（Definition 6.1-2）は、3次元では、デーン手術とよばれ、多様体を構成する基本的な方法になります。</p>

            <p className="leading-relaxed">手術の3次元での例を見ます。</p>

            <ContentBox type="example" title="Example 7.2-5 (デーン手術)">
                <p><InlineMath math="S^3" /> の中の結び目 <InlineMath math="K" />（埋め込まれた円周）の管状近傍 <InlineMath math="S^1 \times D^2" /> を除き、<InlineMath math="D^2 \times S^1" /> を、別の貼り方で戻す操作が、デーン手術である（Definition 6.1-2 で <InlineMath math="p = 1, q = 1" />）。自明な結び目に、貼り方を選ぶことで、<InlineMath math="S^3" />、<InlineMath math="S^2 \times S^1" />、レンズ空間 <InlineMath math="L(p, q)" /> がすべて得られる。たとえば、自明な結び目の補空間はソリッドトーラスで、境界の円周 <InlineMath math="\{pt\} \times S^1" /> に沿って円板を貼ると、<InlineMath math="S^2 \times S^1" /> が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、3次元多様体論の主な結果を述べます。</p>

            <ContentBox type="remark" title="3次元多様体論の主な結果">
                <p>3次元には、次の著しい結果があります。いずれも、本書の範囲を超えるため、証明は与えていません。(1) モイーズの定理：3次元の位相多様体には、滑らかな構造が存在し、微分同相を除いて一意です（他の次元では成り立ちません）。(2) リコリッシュ＝ウォレスの定理：向き付けられた閉3次元多様体は、<InlineMath math="S^3" /> の中の絡み目に沿った、デーン手術で得られます。(3) サーストンの幾何化予想：閉3次元多様体は、素な多様体に分解され、それぞれが、8種類のモデル幾何のいずれかをもつ部分に切り分けられます。(4) ペレルマンの定理：リッチフローを使って、幾何化予想を証明しました。特に、ポアンカレ予想（<InlineMath math="n = 3" />）が従います。3次元では、基本群がほぼ多様体を決めるので、群論的な議論が有効です。</p>
            </ContentBox>

            <p className="leading-relaxed">本節の内容をまとめます。</p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>向き付けられた閉3次元多様体は、モース関数から、2つの同じ種数のハンドル体の貼り合わせ（ヘーガード分解）に分解される。</li>
                    <li>種数 <InlineMath math="0" /> のヘーガード分解をもつ多様体は <InlineMath math="S^3" />、種数 <InlineMath math="1" /> の多様体は、<InlineMath math="S^3" />、<InlineMath math="S^2 \times S^1" />、レンズ空間である。</li>
                    <li>3次元の閉多様体はオイラー標数が <InlineMath math="0" /> で、デーン手術により構成される。幾何化予想（ペレルマン）が、3次元の分類の枠組みを与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
